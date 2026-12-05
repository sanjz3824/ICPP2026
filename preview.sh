#!/data/user/0/ai.antigem/files/usr/bin/sh
# Serve the developed ICPP 2026 site.
#   ./preview.sh        -> http://127.0.0.1:8291
#   ./preview.sh 9000   -> custom port
cd "$(dirname "$0")/site" || exit 1
PORT="${1:-8291}"
echo "ICPP 2026 redesign → http://127.0.0.1:$PORT"
exec python3 -m http.server "$PORT" --bind 127.0.0.1
