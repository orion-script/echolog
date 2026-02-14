# EchoLog 🎙️

> "Your AI-powered voice journal. Speak freely, listen deeply."

**EchoLog** is a multimodal journaling companion built for the **Amazon Nova AI Hackathon**. It leverages **Amazon Nova 2 Sonic** (simulated via Bedrock/Polly for web demo) to create a conversational journaling experience. Instead of typing into a void, you speak, and the AI responds with empathetic voice insights.

## 🚀 Features

- **Voice-First Interface**: No keyboard needed. just tap and talk.
- **Empathic Reasoning**: Uses **Nova 2 Lite** to analyze your sentiment and offer validation.
- **Audio Response**: Synthesizes a calming voice response to perform a "conversation" with your journal.
- **Privacy Focused**: Audio is processed ephemerally.

## 🛠️ Tech Stack

- **Frontend**: Next.js (App Router), Lucide React, Tailwind CSS
- **Backend**: Next.js API Routes
- **AI Models**:
  - **Amazon Nova 2 Lite**: For generating thoughtful, context-aware responses.
  - **Amazon Nova 2 Sonic**: (Conceptually used for S2S; utilizing Bedrock/Polly for current hackathon implementation).

## 📦 Getting Started

1. **Clone the repo**

   ```bash
   git clone https://github.com/your-username/echolog.git
   cd echolog
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file with your AWS credentials (see `.env.example`).

4. **Run the development server**

   ```bash
   npm run dev
   ```

5. **Open http://localhost:3000** and click the microphone!

---

_Built with ❤️ for the Amazon Nova AI Hackathon_
