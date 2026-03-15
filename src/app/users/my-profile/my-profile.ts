import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { ApiService } from '../../core/api';
import { AuthService } from '../../core/auth';

@Component({
  selector: 'app-my-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-profile.html',
  styleUrl: './my-profile.css'
})
export class MyProfileComponent implements OnInit {
  user: any = null;
  reviews: any[] = [];
  completedJobs = 0;
  isLoading = false;
  errorMessage = '';

  constructor(
    private http: HttpClient,
    private api: ApiService,
    private authService: AuthService,
    public router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.isLoading = true;
    this.http.get(`${this.api.baseUrl}/users/me`).subscribe({
      next: (data: any) => {
        this.user = data;
        this.authService.updateCurrentUser(data);
        this.isLoading = false;
        this.cdr.detectChanges();
        this.loadMyReviews(data.id);
        this.loadPublicProfile(data.username);
      },
      error: (err) => {
        this.errorMessage = err.error?.error || 'Failed to load profile.';
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  loadPublicProfile(username: string) {
    this.http.get(`${this.api.baseUrl}/users/${username}`).subscribe({
      next: (data: any) => {
        this.completedJobs = data.completed_jobs || 0;
        this.cdr.detectChanges();
      },
      error: () => {
        this.completedJobs = 0;
      }
    });
  }

  loadMyReviews(userId: string) {
    this.http.get(`${this.api.baseUrl}/reviews/user/${userId}`).subscribe({
      next: (data: any) => {
        this.reviews = Array.isArray(data) ? data :
                       Array.isArray(data.reviews) ? data.reviews : [];
        this.cdr.detectChanges();
      },
      error: () => {
        this.reviews = [];
      }
    });
  }

  logout() {
    this.authService.logout();
  }
}