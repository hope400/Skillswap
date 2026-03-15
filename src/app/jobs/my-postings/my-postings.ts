import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { ApiService } from '../../core/api';

@Component({
  selector: 'app-my-postings',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './my-postings.html',
  styleUrl: './my-postings.css'
})
export class MyPostingsComponent implements OnInit {
  jobs: any[] = [];
  isLoading = false;
  errorMessage = '';

  constructor(
    private http: HttpClient,
    private api: ApiService,
    public router: Router
  ) {}

  ngOnInit() {
    this.loadMyPostings();
  }

  loadMyPostings() {
    this.isLoading = true;
    this.errorMessage = '';

    this.http.get(`${this.api.baseUrl}/jobs/my-postings`).subscribe({
      next: (data: any) => {
        console.log('API Response:', data);
        if (Array.isArray(data)) {
          this.jobs = data;
        } else if (data && Array.isArray(data.jobs)) {
          this.jobs = data.jobs;
        } else if (data && Array.isArray(data.data)) {
          this.jobs = data.data;
        } else {
          this.jobs = [];
        }
        this.isLoading = false;
      },
      error: (err) => {
        console.log('API Error:', err);
        this.errorMessage = err.error?.error || 'Failed to load your jobs. Please try again.';
        this.isLoading = false;
      }
    });
  }

  goToJob(id: string) {
    this.router.navigate(['/jobs', id]);
  }
}
