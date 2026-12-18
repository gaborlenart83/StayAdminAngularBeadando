import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ApiService } from './services/api.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  public readonly api = inject(ApiService);
  private readonly router = inject(Router);

  public logout(): void {
    this.api.logout();
    this.router.navigate(['/login']);
  }
}