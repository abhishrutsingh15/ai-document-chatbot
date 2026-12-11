import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [RouterOutlet, RouterLink, RouterLinkActive, MatToolbarModule, MatButtonModule],
    template: `
    <mat-toolbar color="primary">
      <span>Spring AI RAG</span>
      <span class="spacer"></span>
      <a mat-button routerLink="/chat" routerLinkActive="active-link">Chat</a>
      <a mat-button routerLink="/upload" routerLinkActive="active-link">Upload</a>
    </mat-toolbar>
    <main class="main-content">
      <router-outlet></router-outlet>
    </main>
  `,
    styles: [`
    .spacer { flex: 1 1 auto; }
    .main-content { height: calc(100% - 64px); /* Toolbar height */ }
    .active-link { background: rgba(255,255,255,0.1); }
  `]
})
export class AppComponent {
    title = 'angular-rag';
}
