# Audio_Generation_Gen_Ai

# AI Podcast Generator using n8n, Google Gemini & Murf AI

An AI-powered podcast generation application that transforms user-provided topics into audio podcasts using Generative AI, workflow automation, and Text-to-Speech technology.

The project combines **n8n, Google Gemini, Murf AI, and Custom Frontend Development** to automate the complete process, from receiving user input to generating playable audio.

## Live Application

**Try the Application:** [Click Here to Generate Your Podcast](https://audiogeneration.vercel.app/)

## Project Overview

This project demonstrates how AI models and automation workflows can be integrated to build a real-world AI application.

Users can enter a topic through the frontend application. The input is sent to an n8n production webhook, where Google Gemini processes the topic and generates a podcast script using a Basic LLM Chain.

The generated script is then passed to Murf AI through an HTTP Request API integration to generate speech. Finally, the generated audio response is returned to the application for playback.

## Technologies Used

| Technology | Purpose |
|---|---|
| n8n | Workflow automation |
| Google Gemini | AI-powered script generation |
| Basic LLM Chain | Prompt processing and LLM integration |
| Murf AI | Text-to-Speech generation |
| HTTP Request Node | API integration and audio retrieval |
| Webhook Node | Receiving frontend user input |
| Frontend Development | Application interface and user interaction |
| Vercel | Application deployment |

## How It Works

The application follows an automated workflow:

1. **User Input:** The user enters a podcast topic through the frontend application.
2. **Webhook:** The n8n production webhook receives the user's information.
3. **Basic LLM Chain:** The input is passed to the Basic LLM Chain for prompt processing.
4. **Google Gemini:** Gemini generates the podcast script based on the provided topic and prompt.
5. **Murf AI:** The generated script is sent to Murf AI for voice generation.
6. **HTTP Request:** An HTTP Request node makes the API call and retrieves the generated audio information.
7. **Audio Playback:** The generated audio is returned to the frontend application, where users can listen to their podcasts.

## Workflow Architecture

```text
             User
              |
              v
           Frontend
              |
              v
       n8n Production URL
              |
              v
         Webhook Node
              |
              v
        Basic LLM Chain
              |
              v
        Google Gemini
              |
              v
        Podcast Script
              |
              v
          HTTP Request
              |
              v
            Murf AI
              |
              v
       Generated Audio
              |
              v
       Frontend Playback
```

## Key Features

- AI-powered podcast script generation.
- Topic-based podcast creation.
- Automated workflow using n8n.
- Google Gemini integration for content generation.
- Realistic AI voice generation using Murf AI.
- API-based communication between different services.
- Frontend and backend integration through a production webhook.
- Direct audio playback in the application.

## What I Learned

While building this project, I gained practical experience in:

- Building automated workflows using n8n.
- Understanding Webhooks and Production URLs.
- Integrating Google Gemini with Basic LLM Chain.
- Writing effective prompts for AI-generated content.
- Working with REST APIs and HTTP Request nodes.
- Understanding Text-to-Speech (TTS) technology.
- Connecting frontend applications with backend automation.
- Developing and deploying a web application.
- Integrating third-party AI services into real-world applications.

## Future Improvements

- Multiple AI voice options.
- Support for multiple languages.
- Podcast duration and speaking-style customization.
- Downloadable audio files.
- Multi-speaker podcast generation.
- Podcast history and user management.

## Acknowledgements

Special thanks to the teams behind n8n, Google Gemini, and Murf AI for providing the tools and technologies that made this project possible.

---

**Built as part of my hands-on learning journey in Generative AI, AI Audio Generation, API Integration, and Workflow Automation.**
