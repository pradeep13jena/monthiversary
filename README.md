# Our Story ❤️

A little multi-chapter scrapbook site. No build step, no dependencies — just open it.

## Run it
Because the browser loads separate JS files, open it through a tiny local server (not by double-clicking `index.html`, or the modules may be blocked by the browser):

```bash
cd anniversary
python3 -m http.server 8000
# then visit http://localhost:8000
```

To host it for her: drop the whole `anniversary/` folder on Netlify, Vercel, or GitHub Pages.

## The flow
Cover → Chapter One (The Beginning) → Chapter Two (situp game + heart catch) →
Chapter Three (quiz) → Chapter Four (memory machine) → Chapter Five (kiss counter) →
Chapter Six (the letter) → Final Chapter (Katsutori reveal + confetti).

## Editing content
Everything personal lives in **`js/data.js`** — titles, dates, quiz, memories, kisses, the letter, colors, fonts. Change it there; nothing else needs touching.

- `APP.startDate` drives the "days together" badge.
- `THEME` colors/fonts are applied automatically to the whole site.
- The letter is split automatically: everything up to `"Two months down."` is typed on the Letter page; the rest is used on the final page.

## The phone ping (optional)
When she taps the final button, you can get a free private notification.

1. Install the **ntfy** app (iOS/Android), or open ntfy.sh in a browser.
2. In `js/data.js` → `NOTIFY.topic`, set a private topic name only you know.
3. Subscribe to that same topic in the app.

Set `NOTIFY.enabled = false` to turn it off.

## Files
```
index.html
css/  style.css · animations.css · letter.css
js/   data.js · app.js · hearts.js · situpGame.js · whackHeart.js ·
      quiz.js · memoryMachine.js · kissCounter.js · letter.js
```
`app.js` loads last and wires the chapters together.
