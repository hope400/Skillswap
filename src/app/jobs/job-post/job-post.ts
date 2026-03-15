import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { ApiService } from '../../core/api';

@Component({
  selector: 'app-job-post',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './job-post.html',
  styleUrl: './job-post.css'
})
export class JobPostComponent {
  title = '';
  description = '';
  budget = '';
  category = '';
  errorMessage = '';
  successMessage = '';
  isLoading = false;

  categories = [
    'Web Development', 'Mobile Development', 'Design',
    'Writing', 'Marketing', 'Data Science',
    'DevOps', 'Other'
  ];

  constructor(
    private http: HttpClient,
    private api: ApiService,
    private router: Router
  ) {}

  onSubmit() {
    if (!this.title || !this.description || !this.budget || !this.category) {
      this.errorMessage = 'All fields are required';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    const data = {
      title: this.title,
      description: this.description,
      budget: Number(this.budget),
      category: this.category
    };

    this.http.post(`${this.api.baseUrl}/jobs`, data).subscribe({
      next: () => {
        this.isLoading = false;
        this.successMessage = '🎉 Job posted successfully! Redirecting to your postings...';
        setTimeout(() => this.router.navigate(['/jobs/my-postings']), 2000);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.error || 'Failed to create job.';
      }
    });
  }
}