PSALMIST TRADES — NETLIFY PACKAGE

This version is prepared for Netlify static hosting + a Netlify Function for the AI chat.

DEPLOY
1. Upload this whole project folder/repository to Netlify (not just index.html).
2. If Netlify asks for build settings, use an empty build command (or `npm install`) and publish directory `.`. The included netlify.toml already sets these values.
3. In Netlify: Site configuration / Project configuration > Environment variables, add:
   OPENAI_API_KEY = your secret OpenAI API key
   OPENAI_MODEL = gpt-5.5 (optional; only change if your API account has access to another model)
   Ensure the key is available to Functions/runtime, not only build.
4. Trigger a fresh deploy after adding the variable.
5. Open the deployed site and test the AI chat.

IMPORTANT
- Never put the OpenAI key in index.html, JavaScript sent to the browser, GitHub, or a public message.
- OpenAI API usage is billed separately from a ChatGPT subscription.
- The embedded TradingView chart is interactive, but this starter does not read its candle feed. The AI sees the selected symbol/timeframe and any notes you type. Live candle-based AI analysis requires a separate market-data API and a data-processing engine.
- This is a web app/PWA. To install on iPhone: open the deployed HTTPS site in Safari > Share > Add to Home Screen > Add. It is not yet a native App Store app.
- The starter includes a risk/reward calculator and local trade journal. More advanced indicators and automatic market-structure detection need to be implemented and tested separately.
