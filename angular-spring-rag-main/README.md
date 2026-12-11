# AI Document Chatbot

An application for uploading documents and asking questions about their content using retrieval-augmented generation (RAG).

The project contains:

- An Angular frontend for document uploads and chat.
- A Spring Boot backend for document processing, embeddings, and AI responses.
- PostgreSQL with PGVector for storing and searching document embeddings.
- Google Gemini for generating answers.

## Features

- Upload text documents.
- Split documents into searchable chunks.
- Generate local embeddings with ONNX.
- Store vectors in PostgreSQL with PGVector.
- Retrieve relevant context for each question.
- Chat with documents through a responsive Angular interface.

## Requirements

- Java 25 or a compatible JDK
- Node.js 18 or newer
- npm
- Docker and Docker Compose
- A Google GenAI API key and project ID

## Setup

### 1. Start PostgreSQL

```bash
cd spring-rag
docker compose up -d
```

### 2. Configure the backend

Set the following environment variables:

```bash
GENAI_API_KEY=your-api-key
GENAI_PROJECT_ID=your-project-id
```

Start the Spring Boot application:

```bash
cd spring-rag
./mvnw spring-boot:run
```

On Windows, use:

```powershell
cd spring-rag
.\mvnw.cmd spring-boot:run
```

### 3. Start the frontend

```bash
cd angular-rag
npm install
npm start
```

Open `http://localhost:4200` in a browser.

## Usage

1. Open the upload page and select a text file.
2. Upload the document.
3. Open the chat page.
4. Ask a question about the uploaded document.

## Project Structure

```text
angular-rag/       Angular frontend
spring-rag/        Spring Boot backend
prompts/           Project prompts
```

## Configuration

The backend configuration is in `spring-rag/src/main/resources/application.properties`.

The database defaults to:

- Host: `localhost`
- Port: `5432`
- Database: `mydatabase`
- Username: `myuser`

The application uses 384-dimensional embeddings and the PGVector HNSW index.
