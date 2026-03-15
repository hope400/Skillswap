import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { ApiService } from '../../core/api';

@Component({
  selector: 'app-submit-proposal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './submit-proposal.html',
  styleUrl: './submit-proposal.css'
})
export class SubmitProposalComponent implements OnInit {
  jobId = '';
  job: any = null;
  price = '';
  coverLetter = '';
  errorMessage = '';
  successMessage = '';
  isLoading = false;
  isSubmitting = false;

  constructor(
    private route: ActivatedRoute,
    public router: Router,
    private http: HttpClient,
    private api: ApiService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.jobId = this.route.snapshot.paramMap.get('jobId') || '';
    if (this.jobId) {
      this.loadJob();
    } else {
      this.errorMessage = 'Invalid job ID';
    }
  }

  loadJob() {
    this.isLoading = true;
    this.http.get(`${this.api.baseUrl}/jobs/${this.jobId}`).subscribe({
      next: (data: any) => {
        this.job = data.job ? data.job : data;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.errorMessage = err.error?.error || 'Failed to load job.';
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  onSubmit() {
    if (this.isSubmitting) return;

    if (!this.price) {
      this.errorMessage = 'Price is required';
      return;
    }

    if (!this.coverLetter) {
      this.errorMessage = 'Cover letter is required';
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';

    const data = {
      price: Number(this.price),
      cover_letter: this.coverLetter,
      message: this.coverLetter
    };

    this.http.post(`${this.api.baseUrl}/jobs/${this.jobId}/proposals`, data).subscribe({
      next: (res: any) => {
        this.isSubmitting = false;
        this.successMessage = '🎉 Proposal submitted successfully!';
        this.cdr.detectChanges();
        setTimeout(() => this.router.navigate(['/proposals/my-bids']), 2000);
      },
      error: (err) => {
        this.isSubmitting = false;
        this.errorMessage = err.error?.error || 'Failed to submit proposal.';
        this.cdr.detectChanges();
      }
    });
  }
}