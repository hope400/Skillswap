import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { ApiService } from '../../core/api';
import { AuthService } from '../../core/auth';

@Component({
  selector: 'app-user-reviews',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-reviews.html',
  styleUrl: './user-reviews.css'
})
export class UserReviewsComponent implements OnInit {
  jobId = '';
  targetId = '';
  rating = 0;
  comment = '';
  errorMessage = '';
  successMessage = '';
  isSubmitting = false;
  isReviewMode = false;
  reviews: any[] = [];
  isLoading = false;
  targetUser: any = null;

  constructor(
    private route: ActivatedRoute,
    public router: Router,
    private http: HttpClient,
    private api: ApiService,
    private authService: AuthService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.jobId = this.route.snapshot.paramMap.get('jobId') || '';
    this.targetId = this.route.snapshot.queryParamMap.get('targetId') || '';
    const userId = this.route.snapshot.paramMap.get('id') || '';

    if (this.jobId && this.targetId) {
      this.isReviewMode = true;
      this.cdr.detectChanges();
    } else if (userId) {
      this.loadReviews(userId);
    }
  }

  loadReviews(userId: string) {
    this.isLoading = true;
    this.http.get(`${this.api.baseUrl}/reviews/user/${userId}`).subscribe({
      next: (data: any) => {
        this.reviews = Array.isArray(data) ? data :
                       Array.isArray(data.reviews) ? data.reviews : [];
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.errorMessage = err.error?.error || 'Failed to load reviews.';
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  setRating(value: number) {
    this.rating = value;
    this.cdr.detectChanges();
  }

  submitReview() {
    if (!this.rating) {
      this.errorMessage = 'Please select a rating';
      return;
    }

    if (this.isSubmitting) return;

    this.isSubmitting = true;
    this.errorMessage = '';

    const data = {
      target_id: this.targetId,
      rating: this.rating,
      comment: this.comment
    };

    this.http.post(`${this.api.baseUrl}/jobs/${this.jobId}/reviews`, data).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.successMessage = '🎉 Review submitted successfully!';
        this.cdr.detectChanges();
        setTimeout(() => this.router.navigate(['/jobs', this.jobId]), 2000);
      },
      error: (err) => {
        this.isSubmitting = false;
        this.errorMessage = err.error?.error || 'Failed to submit review.';
        this.cdr.detectChanges();
      }
    });
  }
}