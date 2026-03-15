import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { ApiService } from '../../core/api';

@Component({
  selector: 'app-job-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './job-list.html',
  styleUrl: './job-list.css'
})
export class JobListComponent implements OnInit {
  jobs: any[] = [];
  isLoading = false;
  errorMessage = '';

  category = '';
  minBudget = '';
  status = 'open';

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

  ngOnInit() {
    this.searchJobs();
  }

  searchJobs() {
    this.isLoading = true;
    this.errorMessage = '';

    const body: any = { status: this.status };
    if (this.category) body.category = this.category;
    if (this.minBudget) body.min_budget = Number(this.minBudget);

    this.http.post(`${this.api.baseUrl}/jobs/search`, body).subscribe({
      next: (data: any) => {
        this.jobs = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = err.error?.error || 'Failed to load jobs.';
        this.isLoading = false;
      }
    });
  }

  clearFilters() {
    this.category = '';
    this.minBudget = '';
    this.status = 'open';
    this.searchJobs();
  }

  goToJob(id: string) {
    this.router.navigate(['/jobs', id]);
  }
}