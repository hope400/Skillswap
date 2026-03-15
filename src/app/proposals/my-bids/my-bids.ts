import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { ApiService } from '../../core/api';

@Component({
  selector: 'app-my-bids',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-bids.html',
  styleUrl: './my-bids.css'
})
export class MyBidsComponent implements OnInit {
  bids: any[] = [];
  isLoading = false;
  errorMessage = '';
  successMessage = '';
  isDeletingId = '';

  constructor(
    private http: HttpClient,
    private api: ApiService,
    public router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadBids();
  }

  loadBids() {
    this.isLoading = true;
    this.http.get(`${this.api.baseUrl}/proposals/my-bids`).subscribe({
      next: (data: any) => {
        console.log('My bids:', data);
        this.bids = Array.isArray(data) ? data :
                    Array.isArray(data.proposals) ? data.proposals :
                    Array.isArray(data.bids) ? data.bids : [];
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.errorMessage = err.error?.error || 'Failed to load your bids.';
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  withdrawBid(proposalId: string) {
    this.isDeletingId = proposalId;
    this.errorMessage = '';
    this.http.delete(`${this.api.baseUrl}/proposals/${proposalId}`).subscribe({
      next: () => {
        this.successMessage = 'Proposal withdrawn successfully.';
        this.isDeletingId = '';
        this.loadBids();
      },
      error: (err) => {
        this.errorMessage = err.error?.error || 'Failed to withdraw proposal.';
        this.isDeletingId = '';
        this.cdr.detectChanges();
      }
    });
  }

  getJobId(bid: any): string {
    return bid?.job?.id || bid?.job_id || '';
  }

  getJobTitle(bid: any): string {
    return bid?.job?.title || 'View Job';
  }

  getJobCategory(bid: any): string {
    return bid?.job?.category || '';
  }

  getJobBudget(bid: any): string {
    return bid?.job?.budget || '';
  }

  viewJob(bid: any) {
    const jobId = this.getJobId(bid);
    if (jobId) {
      this.router.navigate(['/jobs', jobId]);
    }
  }

  getStatusClass(status: string): string {
    switch(status) {
      case 'pending': return 'status-pending';
      case 'accepted': return 'status-accepted';
      case 'rejected': return 'status-rejected';
      default: return '';
    }
  }
}