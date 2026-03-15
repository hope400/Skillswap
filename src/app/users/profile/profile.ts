import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { ApiService } from '../../core/api';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class ProfileComponent implements OnInit {
  user: any = null;
  reviews: any[] = [];
  isLoading = false;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    public router: Router,
    private http: HttpClient,
    private api: ApiService
  ) {}

  ngOnInit() {
    const username = this.route.snapshot.paramMap.get('username') || '';
    this.loadProfile(username);
  }

  loadProfile(username: string) {
    this.isLoading = true;
    this.http.get(`${this.api.baseUrl}/users/${username}`).subscribe({
      next: (data: any) => {
        this.user = data;
        this.isLoading = false;
        this.loadReviews(data.id);
      },
      error: (err) => {
        this.errorMessage = err.error?.error || 'User not found.';
        this.isLoading = false;
      }
    });
  }

  loadReviews(userId: string) {
    this.http.get(`${this.api.baseUrl}/reviews/user/${userId}`).subscribe({
      next: (data: any) => this.reviews = data,
      error: () => this.reviews = []
    });
  }
}
