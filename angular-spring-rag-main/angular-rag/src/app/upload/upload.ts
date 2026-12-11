import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ChatService } from '../chat/chat.service';

@Component({
    selector: 'app-upload',
    standalone: true,
    imports: [
        CommonModule,
        MatButtonModule,
        MatIconModule,
        MatProgressBarModule,
        MatCardModule,
        MatSnackBarModule
    ],
    templateUrl: './upload.html',
    styleUrl: './upload.scss'
})
export class Upload {
    private chatService = inject(ChatService);
    private snackBar = inject(MatSnackBar);

    isUploading = signal(false);
    selectedFile = signal<File | null>(null);

    onFileSelected(event: any) {
        const file = event.target.files[0];
        if (file) {
            this.selectedFile.set(file);
        }
    }

    uploadFile() {
        const file = this.selectedFile();
        if (!file) return;

        this.isUploading.set(true);
        this.chatService.upload(file).subscribe({
            next: (response) => {
                this.isUploading.set(false);
                this.selectedFile.set(null);
                this.snackBar.open('Document uploaded successfully!', 'Close', { duration: 3000 });
            },
            error: (err) => {
                console.error('Upload error', err);
                this.isUploading.set(false);
                this.snackBar.open('Error uploading document.', 'Close', { duration: 3000 });
            }
        });
    }
}
