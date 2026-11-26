# Psalmist Trades — starter app

This package contains a responsive web app/PWA starter with:
- TradingView embedded interactive chart (internet required; provider availability/entitlements apply)
- Symbol and timeframe selectors
- Manual risk/reward calculator
- Local-device trade journal
- AI chat backend using the OpenAI Responses API
- PWA manifest and service worker for Add to Home Screen

## Important current limits
- The embedded TradingView chart is live/interactive when its provider serves the selected market, but it is not a direct broker feed.
- The AI receives the selected symbol, timeframe and notes you type. This starter does **not** read TradingView's internal live candle feed, so do not ask it to claim it has inspected live prices.
- Automatic indicator calculations, automatic BOS/CHoCH/FVG detection, broker execution, user accounts and cloud-synced journal are not included yet.
- Never put your OpenAI API key in `index.html` or any browser code.

## Run locally
Requires Node.js 18+.

1. Extract this ZIP.
2. In the folder, run `npm install`.
3. Set your API key in the server environment:
   - macOS/Linux: `export OPENAI_API_KEY="your-key"`
   - Windows PowerShell: `$env:OPENAI_API_KEY="your-key"`
4. Optional model override: `OPENAI_MODEL` (default `gpt-5.5`).
5. Run `npm start`.
6. Open `http://localhost:3000`.

The API key is private. Do not send it in chat or commit it to source control. OpenAI API usage is billed separately from a ChatGPT subscription.

## Put it on your iPhone
A PWA must be hosted on an HTTPS domain for reliable installation and service-worker support.

1. Deploy this folder to a Node-capable HTTPS host (for example Render, Railway, Fly.io, or another host that supports Node apps).
2. Add `OPENAI_API_KEY` as a private environment variable in the host dashboard. Never add it to public files.
3. Deploy and open your HTTPS app URL in Safari on iPhone.
4. Tap Share → Add to Home Screen → Add.
5. Launch Psalmist Trades from the new Home Screen icon.

On Android, open the HTTPS URL in Chrome and use the browser menu → Install app / Add to Home screen.

## Notes
- This starter does not include authentication, rate limiting, billing controls, or user data cloud sync. Add these before public launch.
- The chart may be delayed or restricted depending on instrument, region, and TradingView/provider terms.
- This is educational software, not financial advice.
