#!/bin/bash
# Gets a machine ready. Extra swap first: a free private one has 7 GB of memory and is shut down when that is full.
set -e
(sudo fallocate -l 10G /mnt/sing.swap && sudo chmod 600 /mnt/sing.swap && sudo mkswap -q /mnt/sing.swap && sudo swapon /mnt/sing.swap) >/dev/null 2>&1 || echo "no extra swap"
free -m | head -3; nproc
uv venv -q -p 3.11 /tmp/v; for n in 1 2 3; do uv pip install -q -p /tmp/v/bin/python --torch-backend cpu -r "$(dirname "$0")/requirements.txt" $EXTRA && break; sleep 5; done
mkdir -p /tmp/seed-vc && cd /tmp/seed-vc && git init -q && git fetch -q --depth 1 https://github.com/Plachtaa/seed-vc 51383efd921027683c89e5348211d93ff12ac2a8 && git checkout -q -f FETCH_HEAD
