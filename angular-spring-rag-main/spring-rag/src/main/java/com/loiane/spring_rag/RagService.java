package com.loiane.spring_rag;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.model.ChatResponse;
import org.springframework.ai.chat.prompt.Prompt;
import org.springframework.ai.document.Document;
import org.springframework.ai.google.genai.GoogleGenAiChatOptions;
import org.springframework.ai.reader.TextReader;
import org.springframework.ai.transformer.splitter.TokenTextSplitter;
import org.springframework.ai.vectorstore.SearchRequest;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class RagService {

        private static final Logger logger = LoggerFactory.getLogger(RagService.class);

        private final ChatClient chatClient;
        private final VectorStore vectorStore;

        @Value("classpath:/prompts/rag-prompt-template.st")
        private Resource ragPromptTemplate;

        public RagService(ChatClient.Builder chatClientBuilder, VectorStore vectorStore) {
                this.chatClient = chatClientBuilder.build();
                this.vectorStore = vectorStore;
        }

        public void ingest(MultipartFile file) throws IOException {
                Resource resource = file.getResource();
                // Simple text reader for now. Ideally should handle PDF/Tika etc.
                // Assuming text/custom resource loading for simplicity as per request context
                // or we can use TikaDocumentReader if we add dependency.
                // For this demo, let's assume text based or simple read.

                // Correct approach with Spring AI 1.x:
                // Reads content as plain text.
                TextReader textReader = new TextReader(resource);
                textReader.getCustomMetadata().put("filename", file.getOriginalFilename());

                List<Document> documents = textReader.read();

                TokenTextSplitter textSplitter = new TokenTextSplitter();
                List<Document> splitDocuments = textSplitter.apply(documents);

                // Sanitize content to remove null bytes (Postgres limitation for text columns)
                List<Document> sanitizedDocuments = splitDocuments.stream()
                                .map(doc -> {
                                        String content = doc.getText();
                                        if (content != null && content.contains("\u0000")) {
                                                return new Document(doc.getId(), content.replace("\u0000", ""),
                                                                doc.getMetadata());
                                        }
                                        return doc;
                                })
                                .toList();

                vectorStore.add(sanitizedDocuments);
                logger.info("Ingested document: {}", file.getOriginalFilename());
        }

        public String chat(String query) {
                List<Document> similarDocuments = vectorStore
                                .similaritySearch(SearchRequest.builder().query(query).topK(2).build());

                String information = similarDocuments.stream()
                                .map(Document::getText)
                                .collect(Collectors.joining(System.lineSeparator()));

                String promptString = """
                                You are a helpful assistant.

                                Context information is below.
                                ---------------------
                                {information}
                                ---------------------

                                Given the context and provided history information and not prior knowledge,
                                reply to the user comment. If the answer is not in the context, inform
                                the user that you can't answer the question.

                                User comment: {query}
                                """;

                return chatClient.prompt()
                                .user(u -> u.text(promptString)
                                                .param("information", information)
                                                .param("query", query))
                                .call()
                                .content();
        }

        public String test() {
                return chatClient.prompt().user("Generate the names of 5 famous pirates.").call().content();
        }
}
