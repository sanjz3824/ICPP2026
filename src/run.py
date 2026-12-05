#!/usr/bin/env python3
"""One-tap preview of the ICPP 2026 site.

Open this file in the AntiGem IDE and press Run: the IDE's built-in Python
runner executes it, starts a local web server and opens index.html.
"""
import http.server
import os
import socketserver
import subprocess
import threading
import time

HERE = os.path.dirname(os.path.abspath(__file__))
PORT = 8777


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_args):
        pass


def open_browser():
    time.sleep(1.0)
    url = f"http://127.0.0.1:{PORT}/index.html"
    try:
        subprocess.Popen(["termux-open-url", url],
                         stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    except Exception:
        try:
            import webbrowser
            webbrowser.open(url)
        except Exception:
            pass


if __name__ == "__main__":
    os.chdir(HERE)
    threading.Thread(target=open_browser, daemon=True).start()
    print(f"Preview → http://127.0.0.1:{PORT}/index.html")
    print("Press Ctrl+C in this terminal to stop the server.")
    with socketserver.TCPServer(("127.0.0.1", PORT), QuietHandler) as server:
        server.serve_forever()
