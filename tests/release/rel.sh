#!/bin/bash
# rel.sh : puts the game folder at /monte/ on a fresh copy of main (nothing is sent until rel.sh push)
set -e; cd /home/user/monte-toboggan
if [ "$1" = push ]; then cd /tmp/wrel; git push origin HEAD:main; exit; fi
git fetch -q origin main; [ -d /tmp/wrel ] && git worktree remove --force /tmp/wrel; git worktree add -q --detach /tmp/wrel origin/main
mkdir -p /tmp/wrel/monte; rm -rf /tmp/wrel/monte; mkdir -p /tmp/wrel/monte; tar cf - -C descida --exclude=_sc.html . | tar xf - -C /tmp/wrel/monte; cd /tmp/wrel; git add -A monte; git status --short | awk '{print $1}' | sort | uniq -c; git diff --cached --stat -- descida index.html sw.js toboggan | tail -1
git commit -q -m "Monte Toboggan Run v75: solid bodies and natural movement in the ten falls, music for five of them, 19 new house fronts, coins come along into the Home Screen icon, steadier on weak Wi-Fi

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_011XdaZrsauH54woNFik8xj8"; git log --oneline -2
