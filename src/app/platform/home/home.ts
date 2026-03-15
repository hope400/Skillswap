import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../core/auth';
import { ApiService } from '../../core/api';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent implements OnInit {
  stats: any = null;
  isLoggedIn = false;

  constructor(
    private http: HttpClient,
    private api: ApiService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.isLoggedIn = this.authService.isLoggedIn();
    this.http.get(`${this.api.baseUrl}/platform/stats`).subscribe({
      next: (data) => this.stats = data,
      error: () => this.stats = null
    });
  }
}