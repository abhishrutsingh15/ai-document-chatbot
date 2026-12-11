I'd like to create a Spring Boot application that uses Spring AI to create a chatbot that can answer questions about a document that has been uploaded by the user - RAG user case.

The application should have the following features:

- Upload a document
- The chat client should be able to answer questions about the document

Tech stack:

- Spring Boot
- Spring AI
- Spring Data JPA
- Spring Web
- Spring Docker Compose
- PostgreSQL
- Docker

I have created the project structure and added the dependencies in the pom.xml file: spring-rag folder.

Additionally, I'd like to create an Angular v21 UI that will be used to upload the document and interact with the chatbot.

The Angular UI should have the following features:

- A chat client interface (similar to Google Gemini chat client)
- A button where the user can upload a document
- The chat client should be able to answer questions about the document

The Angular UI should be built using the following technologies:

- Angular v21
- Angular Material
- Angular Signals whenever possible, including HttpResource.

I have created the Angular project structure and added the dependencies in the package.json file: angular-rag folder.

Draft a plan for the application AP and the Angular UI. Don't write any code yet.