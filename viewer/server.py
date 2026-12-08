#!/usr/bin/env python3
"""
Local web server for the SPH Mobile UX Research documentation viewer.
Zero external dependencies — uses Python 3 standard library only.
"""

import argparse
import http.server
import json
import mimetypes
import os
import socket
import socketserver
import threading
import urllib.parse
import webbrowser
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
VIEWER_DIR = Path(__file__).resolve().parent

IGNORE_DIRS = {".git", ".gemini", "__pycache__", "node_modules", "viewer"}
DOC_EXTENSIONS = {".md", ".txt"}
IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg"}
MEDIA_EXTENSIONS = IMAGE_EXTENSIONS | {".mp4", ".webm", ".mov", ".pdf"}


def categorize_path(rel_path: str) -> str:
    norm = rel_path.replace("\\", "/")
    if norm.startswith("presentation/"):
        return "presentation"
    if norm.startswith("analysis/diagrams/"):
        return "diagrams"
    if norm.startswith("analysis/"):
        return "analysis"
    if norm.startswith("references/eka/"):
        return "eka_refs"
    if norm.startswith("references/sph/"):
        return "sph_refs"
    return "root"


def scan_workspace() -> dict:
    docs = []
    images = []
    others = []

    for dirpath, dirnames, filenames in os.walk(ROOT_DIR):
        dirnames[:] = sorted(
            d for d in dirnames if d not in IGNORE_DIRS and not d.startswith(".")
        )
        for fname in sorted(filenames):
            if fname.startswith("."):
                continue
            full_path = Path(dirpath) / fname
            rel_path = full_path.relative_to(ROOT_DIR).as_posix()
            ext = full_path.suffix.lower()
            category = categorize_path(rel_path)
            size = full_path.stat().st_size

            entry = {
                "path": rel_path,
                "name": fname,
                "category": category,
                "ext": ext,
                "size": size,
            }

            if ext in DOC_EXTENSIONS:
                # Extract first H1 title if markdown
                title = fname
                if ext == ".md":
                    try:
                        with open(full_path, "r", encoding="utf-8", errors="replace") as f:
                            for _ in range(15):
                                line = f.readline()
                                if not line:
                                    break
                                stripped = line.strip()
                                if stripped.startswith("# "):
                                    title = stripped[2:].strip()
                                    break
                    except OSError:
                        pass
                entry["title"] = title
                docs.append(entry)
            elif ext in IMAGE_EXTENSIONS:
                images.append(entry)
            elif ext in MEDIA_EXTENSIONS:
                others.append(entry)

    return {"docs": docs, "images": images, "others": others}


def search_docs(query: str) -> list:
    q = query.strip().lower()
    if not q:
        return []
    results = []
    for dirpath, dirnames, filenames in os.walk(ROOT_DIR):
        dirnames[:] = sorted(
            d for d in dirnames if d not in IGNORE_DIRS and not d.startswith(".")
        )
        for fname in sorted(filenames):
            full_path = Path(dirpath) / fname
            if full_path.suffix.lower() not in DOC_EXTENSIONS:
                continue
            rel_path = full_path.relative_to(ROOT_DIR).as_posix()
            try:
                text = full_path.read_text(encoding="utf-8", errors="replace")
            except OSError:
                continue
            lines = text.splitlines()
            matches = []
            title = fname
            for idx, line in enumerate(lines, 1):
                if idx <= 15 and line.strip().startswith("# ") and title == fname:
                    title = line.strip()[2:].strip()
                if q in line.lower():
                    matches.append({"line": idx, "text": line.strip()[:160]})
                    if len(matches) >= 5:
                        break
            if matches or q in rel_path.lower():
                results.append(
                    {
                        "path": rel_path,
                        "name": fname,
                        "title": title,
                        "category": categorize_path(rel_path),
                        "matches": matches,
                    }
                )
    return results


class ViewerHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT_DIR), **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path

        if path == "/" or path == "":
            self.send_response(302)
            self.send_header("Location", "/viewer/index.html")
            self.end_headers()
            return

        if path == "/api/files":
            data = scan_workspace()
            self._send_json(data)
            return

        if path == "/api/search":
            qs = urllib.parse.parse_qs(parsed.query)
            q = qs.get("q", [""])[0]
            results = search_docs(q)
            self._send_json({"query": q, "results": results})
            return

        super().do_GET()

    def _send_json(self, payload: dict):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(200)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, format, *args):
        # Quiet logging except errors
        pass


class ReusableTCPServer(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True
    daemon_threads = True


def find_free_port(preferred: int = 8080) -> int:
    for port in [preferred, 8081, 8088, 8888, 0]:
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            try:
                s.bind(("127.0.0.1", port))
                return s.getsockname()[1]
            except OSError:
                continue
    return 0


def main():
    parser = argparse.ArgumentParser(description="SPH Mobile Documentation Viewer Server")
    parser.add_argument("--port", type=int, default=8080, help="Preferred port (default: 8080)")
    parser.add_argument("--no-open", action="store_true", help="Do not open browser automatically")
    args = parser.parse_args()

    mimetypes.add_type("text/markdown; charset=utf-8", ".md")
    port = find_free_port(args.port)
    url = f"http://127.0.0.1:{port}/viewer/index.html"

    with ReusableTCPServer(("127.0.0.1", port), ViewerHandler) as httpd:
        print(f"SPH UX Research Viewer berjalan di: {url}")
        print(f"Folder kerja: {ROOT_DIR}")
        print("Tekan Ctrl+C untuk menghentikan server.")
        if not args.no_open:
            threading.Timer(0.5, lambda: webbrowser.open(url)).start()
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer dihentikan.")


if __name__ == "__main__":
    main()
