# one round of play: dab the brightest dots seen in the last screenshot, let it run, look again
last=$(ls s*.png | sort | tail -1);pts=$(python3 dots.py $last ${1:-30})
for xy in $pts; do curl -s "localhost:9100/click?x=${xy%,*}&y=${xy#*,}" >/dev/null; done
curl -s "localhost:9100/move?x=640&y=12" >/dev/null; curl -s "localhost:9100/wait?ms=${2:-15000}&shot&name=${3:-r}"
