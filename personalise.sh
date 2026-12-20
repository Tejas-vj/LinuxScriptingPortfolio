#!/bin/bash
# Fills in your name, USN and roll number in index.html.
# Run it once:  bash personalise.sh
cd "$(dirname "$0")" || exit 1

read -p "Full name: " NAME
read -p "USN (e.g. 01FE26BEC019): " USN
read -p "Roll number: " ROLL

sed -i "s/__NAME__/$NAME/g; s/__USN__/$USN/g; s/__ROLL__/$ROLL/g" index.html

echo "Done. Now run:  python3 -m http.server 8000"
echo "Then open http://localhost:8000 in your browser."
