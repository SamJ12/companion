#!/bin/bash
# Gets a machine ready. A free private one has 7 GB of memory and is shut down when that is full, so it gets some extra
# swap, but only from disk space the models don't need.
set -e
df -h / /mnt 2>/dev/null | tail -2; room=$(df --output=avail -BG / | tail -1 | tr -dc 0-9); size=$((room - 11)); [ "$size" -gt 6 ] && size=6
if [ "$size" -ge 2 ]; then (sudo fallocate -l ${size}G /sing.swap && sudo chmod 600 /sing.swap && sudo mkswap -q /sing.swap && sudo swapon /sing.swap) >/dev/null 2>&1 || echo "no extra swap"; fi
free -m | head -3; nproc
uv venv -q -p 3.11 /tmp/v; for n in 1 2 3; do uv pip install -q -p /tmp/v/bin/python --torch-backend cpu -r "$(dirname "$0")/requirements.txt" $EXTRA && break; sleep 5; done
mkdir -p /tmp/seed-vc && cd /tmp/seed-vc && git init -q && git fetch -q --depth 1 https://github.com/Plachtaa/seed-vc 51383efd921027683c89e5348211d93ff12ac2a8 && git checkout -q -f FETCH_HEAD
