#!/bin/bash
# Puts a folder on its own branch without history: hand.sh FOLDER BRANCH   (SONG: any checkout of the private repository)
set -e
T=$(mktemp -d); cp "$1"/* "$T/"; cd "$T"; export GIT_INDEX_FILE="$T.index" GIT_WORK_TREE="$T" GIT_DIR="$SONG/.git"
git add -A -f .
C=$(git -c user.name="github-actions[bot]" -c user.email="41898282+github-actions[bot]@users.noreply.github.com" commit-tree "$(git write-tree)" -m "$2")
for n in 1 2 3 4 5; do git push -q -f origin "$C:refs/heads/$2" && exit 0; sleep $((n * 4)); done
exit 1
