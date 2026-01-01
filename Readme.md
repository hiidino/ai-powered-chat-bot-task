# Spotmies AI Support Chat Widget

A full-stack AI-powered support chat widget that allows website visitors to ask questions and receive answers grounded in an internal knowledge base. The system also tracks conversations and provides analytics on common user queries.

## Features

- React Chat Widget for website visitors
- Knowledge Base Search using MongoDB text indexing
- AI-ready Architecture (RAG) with pluggable OpenAI integration
- Conversation Context Tracking per session
- Analytics Dashboard showing most frequent user queries
- MongoDB Atlas for cloud-hosted persistence

## Architecture Overview

- User sends a message via the React chat widget
- Backend searches relevant knowledge base articles from MongoDB
- Conversation history is stored per session
- User queries are logged and aggregated for analytics

## Tech Stack 

### Backend  

- Node.js
- Express.js
- MongoDB (Atlas)
- Mongoose
- OpenAI API (optional, with fallback) 

### Frontend  

- React.js
- react-router-dom
- Fetch API

### Database 

- MongoDB Atlas
- Text Indexing for full-text search
- Aggregation pipelines for analytics

## Project Structure  

```
spotmies-chatbot/
├── backend/
│   ├── src/
│   │   ├── models/
│   │   │   ├── Article.js
│   │   │   ├── Conversation.js
│   │   │   └── QueryLog.js
│   │   ├── routes/
│   │   │   ├── chat.routes.js
│   │   │   └── analytics.routes.js
│   │   ├── services/
│   │   │   ├── search.service.js
│   │   │   └── openai.service.js
│   │   ├── app.js
│   │   └── server.js
│   ├── .env
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/ChatWidget.jsx
│   │   ├── pages/Analytics.jsx
│   │   ├── api.js
│   │   └── App.jsx
│   └── package.json
│
└── README.md
```

## How to Run  

### Backend  
```bash
cd Backend
npm install 
node src/server.js
```
Backend runs on: http://localhost:5000

### Frontend
```bash
cd Frontend
npm install
npm run dev
```
Frontend runs on: http://localhost:5173

## AI Integration 

The system supports OpenAI-based response generation using a retrieval-augmented generation (RAG) approach.

## Security & Best Practices

- API keys stored in environment variables
- .env excluded via .gitignore
- AI calls handled server-side only
- Usage limits recommended for OpenAI billing

## Deliverables Covered

- React chat widget
- MongoDB knowledge base with indexing
- Context tracking
- Analytics dashboard
- Demo data & screenshots

## Author : Dino raj