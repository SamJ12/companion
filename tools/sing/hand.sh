#!/bin/bash
# Puts a folder on its own branch without history, where the app picks it up: hand.sh FOLDER step|hook|out   (ID: the song)
set -e
rm -rf "/tmp/hand-$2"; mkdir "/tmp/hand-$2"; cp "$1"/* "/tmp/hand-$2/"
cd "/tmp/hand-$2"; export GIT_INDEX_FILE="/tmp/hand-$2.index" GIT_WORK_TREE="/tmp/hand-$2" GIT_DIR="$SONG/.git"
rm -f "$GIT_INDEX_FILE"; git add -A -f .
C=$(git -c user.name="github-actions[bot]" -c user.email="41898282+github-actions[bot]@users.noreply.github.com" commit-tree "$(git write-tree)" -m "Song $ID, $2")
for n in 1 2 3 4; do git push -q -f origin "$C:refs/heads/$2-$ID" && exit 0; sleep $((n * 4)); done
exit 1
