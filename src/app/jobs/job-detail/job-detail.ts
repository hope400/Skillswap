import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { ApiService } from '../../core/api';
import { AuthService } from '../../core/auth';

@Component({
  selector: 'app-job-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './job-detail.html',
  styleUrl: './job-detail.css'
})
export class JobDetailComponent implements OnInit {
  job: any = null;
  proposals: any[] = [];
  currentUser: any = null;
  isLoading = true;
  isActionLoading = false;
  errorMessage = '';
  successMessage = '';
  jobId = '';

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private api: ApiService,
    private authService: AuthService,
    public router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.currentUser = this.authService.getCurrentUser();
    this.jobId = this.route.snapshot.paramMap.get('id') || '';
    if (this.jobId) {
      this.loadJob();
    } else {
      this.errorMessage = 'Invalid job ID';
      this.isLoading = false;
    }
  }

 loadJob() {
  this.isLoading = true;
  this.job = null;
  this.http.get(`${this.api.baseUrl}/jobs/${this.jobId}`).subscribe({
    next: (data: any) => {
      this.job = data.job ? data.job : data;
      this.isLoading = false;
      this.cdr.detectChanges();
      if (this.isOwner) {
        this.loadProposals();
      }
    },
    error: (err) => {
      this.errorMessage = err.error?.error || 'Failed to load job.';
      this.isLoading = false;
      this.cdr.detectChanges();
    }
  });
}
loadProposals() {
  this.http.get(`${this.api.baseUrl}/jobs/${this.jobId}/proposals`).subscribe({
    next: (data: any) => {
      console.log('Proposals:', data);
      this.proposals = Array.isArray(data) ? data :
                       Array.isArray(data.proposals) ? data.proposals : [];
      this.cdr.detectChanges();
    },
    error: () => {
      this.proposals = [];
      this.cdr.detectChanges();
    }
  });
}

  get isOwner(): boolean {
    if (!this.currentUser || !this.job) return false;
    return this.job?.owner?.id === this.currentUser?.id ||
           this.job?.owner_id === this.currentUser?.id;
  }

  get isFreelancer(): boolean {
    if (!this.currentUser || !this.job) return false;
    return this.job?.freelancer?.id === this.currentUser?.id;
  }

  get canSubmitProposal(): boolean {
    return !!this.currentUser && !this.isOwner && this.job?.status === 'open';
  }

  get canComplete(): boolean {
    return (this.isOwner || this.isFreelancer) && this.job?.status === 'in_progress';
  }

  get canReview(): boolean {
    return (this.isOwner || this.isFreelancer) && this.job?.status === 'completed';
  }

  acceptProposal(proposalId: string) {
    this.isActionLoading = true;
    this.errorMessage = '';
    this.http.patch(`${this.api.baseUrl}/proposals/${proposalId}/accept`, {}).subscribe({
      next: () => {
        this.successMessage = 'Proposal accepted! Job is now in progress.';
        this.isActionLoading = false;
        this.loadJob();
      },
      error: (err) => {
        this.errorMessage = err.error?.error || 'Failed to accept proposal.';
        this.isActionLoading = false;
      }
    });
  }

  completeJob() {
    this.isActionLoading = true;
    this.errorMessage = '';
    this.http.patch(`${this.api.baseUrl}/jobs/${this.jobId}/complete`, {}).subscribe({
      next: () => {
        this.successMessage = 'Job marked as completed!';
        this.isActionLoading = false;
        this.loadJob();
      },
      error: (err) => {
        this.errorMessage = err.error?.error || 'Failed to complete job.';
        this.isActionLoading = false;
      }
    });
  }

  deleteProposal(proposalId: string) {
    this.isActionLoading = true;
    this.http.delete(`${this.api.baseUrl}/proposals/${proposalId}`).subscribe({
      next: () => {
        this.successMessage = 'Proposal withdrawn.';
        this.isActionLoading = false;
        this.loadJob();
      },
      error: (err) => {
        this.errorMessage = err.error?.error || 'Failed to withdraw proposal.';
        this.isActionLoading = false;
      }
    });
  }

  goToReview() {
    const targetId = this.isOwner
      ? this.job?.freelancer?.id
      : this.job?.owner?.id;
    this.router.navigate(['/jobs', this.jobId, 'review'], {
      queryParams: { targetId }
    });
  }
}