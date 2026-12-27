# MindEase

An interactive mental wellness website that makes well-being resources, mindful breathing, mood check-ins and a conversational AI demonstration accessible through a responsive interface.

**Technologies:** HTML, CSS, JavaScript, Bootstrap, Node.js, Express, OpenAI API  
**Academic module:** Front-End Development — Singapore Polytechnic  
**Hosted site:** [fed-ca2-chi.vercel.app](https://fed-ca2-chi.vercel.app)

## Features

- Interactive guided breathing exercises and mental wellness information.
- Daily mood check-ins and visual progress, stored locally in the browser.
- Responsive navigation, information pages, forms and FAQs.
- Chat interface connected through an Express backend to OpenAI's GPT-4o mini model.

## Repository structure

```text
index.html       Home, breathing exercises and mood check-ins
info.html        Mental wellness information
get-started.html Forms, FAQs and chatbot interface
css/             Page and component styles
script/          Frontend interactions
server.js        Express server and /chat endpoint
package.json     Node.js dependencies and start command
```

## Getting started

Install Node.js and clone the repository, then run:

```bash
git clone https://github.com/Inferno1172/mindease-mental-health-website.git
cd mindease-mental-health-website
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000). To enable the chatbot, supply an `OPENAI_API_KEY` as a server-side environment variable before starting the app. Do not commit or place a real API key in publicly served files. The other website features do not require an API key.

## Scope

This is an academic prototype, not a medical or therapy service. Chat messages are sent to the OpenAI API and the current server logs submitted messages; do not enter sensitive personal information in the demo.
