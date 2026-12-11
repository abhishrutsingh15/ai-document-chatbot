import { Routes } from '@angular/router';
import { Chat } from './chat/chat';
import { Upload } from './upload/upload';

export const routes: Routes = [
    { path: 'chat', component: Chat },
    { path: 'upload', component: Upload },
    { path: '', redirectTo: '/chat', pathMatch: 'full' }
];
