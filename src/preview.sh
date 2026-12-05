#!/data/user/0/ai.antigem/files/usr/bin/bash
# Preview the ICPP 2026 site — picks the first free port from 8777.
cd "$(dirname "$0")" || exit 1
PORT=8777
while (exec 3<>"/dev/tcp/127.0.0.1/$PORT") 2>/dev/null; do
  exec 3>&- 2>/dev/null || true
  PORT=$((PORT + 1))
done
URL="http://127.0.0.1:$PORT/index.html"
echo "▶ ICPP 2026 — serving on $URL"
echo "  Press Ctrl+C to stop."
( sleep 1.2; termux-open-url "$URL" >/dev/null 2>&1 || true ) &
exec python3 -m http.server "$PORT" --bind 127.0.0.1
