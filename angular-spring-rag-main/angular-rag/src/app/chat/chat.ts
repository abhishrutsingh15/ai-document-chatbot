import { Component, signal, inject, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ChatService } from './chat.service';
import { marked } from 'marked';

interface Message {
    text: string;
    isUser: boolean;
}

@Component({
    selector: 'app-chat',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatIconModule,
        MatProgressSpinnerModule
    ],
    templateUrl: './chat.html',
    styleUrl: './chat.scss',
    encapsulation: ViewEncapsulation.None // To style marked HTML
})
export class Chat {
    private chatService = inject(ChatService);

    messages = signal<Message[]>([]);
    userInput = signal('');
    isLoading = signal(false);

    async sendMessage() {
        const input = this.userInput();
        if (!input.trim()) return;

        // Add user message
        this.messages.update(msgs => [...msgs, { text: input, isUser: true }]);
        this.userInput.set('');
        this.isLoading.set(true);

        this.chatService.chat(input).subscribe({
            next: (response) => {
                // Parse markdown to HTML
                const htmlContent = marked.parse(response) as string;
                this.messages.update(msgs => [...msgs, { text: htmlContent, isUser: false }]);
                this.isLoading.set(false);
            },
            error: (err) => {
                console.error('Chat error', err);
                this.messages.update(msgs => [...msgs, { text: 'Error getting response.', isUser: false }]);
                this.isLoading.set(false);
            }
        });
    }

    // Helper to handle enter key
    onKeydown(event: KeyboardEvent) {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            this.sendMessage();
        }
    }
}
