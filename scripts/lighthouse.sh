#!/bin/sh
# Scores the main pages out of 100 with Lighthouse, as a phone sees them. Run after a build with:
# scripts/lighthouse.sh
set -e
PORT=3109
node node_modules/next/dist/bin/next start -p $PORT >/dev/null &
SERVER=$!
trap 'kill $SERVER' EXIT
sleep 3

SUMMARY="${GITHUB_STEP_SUMMARY:-/dev/stdout}"
for PAGE in / /blog /blog/building-latamap-website /portfolio /personal/music /contact; do
	npx --yes lighthouse@13 "http://127.0.0.1:$PORT$PAGE" --quiet --output=json \
		--chrome-flags="--headless --no-sandbox" |
		PAGE="$PAGE" node -e '
			const { categories } = JSON.parse(require("fs").readFileSync(0, "utf8"));
			const scores = Object.values(categories).map((x) => `${x.title} ${Math.round(x.score * 100)}`);
			console.log(`- ${process.env.PAGE}: ${scores.join(", ")}`);
		' >>"$SUMMARY"
done
