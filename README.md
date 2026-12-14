# 222 Angel Divine Blessings

**Ask • Receive • Believe**

A responsive tarot-reflection and angel-guidance website with secure server-side OpenAI integration.

## Features
- Ocean-teal and antique-gold responsive interface
- One-, three- and five-card readings
- 78-card tarot deck selection
- AI-generated interpretations through the OpenAI Responses API
- Local reading history stored in the visitor's browser
- Input validation and API rate limiting

## Run locally
1. Install Node.js 20 or later.
2. Run `npm install`.
3. Set `OPENAI_API_KEY` in your shell environment. Never commit a real key.
4. Optional: set `OPENAI_MODEL` (default: `gpt-5-mini`).
5. Run `npm start` and open http://localhost:3000.

## Deploy on Render
Create a Node Web Service from this GitHub repository.
- Build command: `npm install`
- Start command: `npm start`

In Render > Environment, add `OPENAI_API_KEY` with your OpenAI API key. Optionally add `OPENAI_MODEL=gpt-5-mini`. Deploy.

## Privacy and safety
Questions and card context are sent to OpenAI to generate readings. This server does not persist reading requests. Saved history is stored only in the visitor's browser and can be cleared there. Do not enter sensitive personal information. Publish an appropriate privacy policy and obtain required consent before public launch. This app offers spiritual reflection and entertainment, not guaranteed predictions or professional advice. OpenAI API usage is billed separately from ChatGPT subscriptions.
