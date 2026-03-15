import { Routes } from '@angular/router';
import { authGuard } from './core/auth-guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./platform/home/home').then(m => m.HomeComponent)
  },
  {
    path: 'auth/login',
    loadComponent: () =>
      import('./auth/login/login').then(m => m.LoginComponent)
  },
  {
    path: 'auth/register',
    loadComponent: () =>
      import('./auth/register/register').then(m => m.RegisterComponent)
  },
  {
    path: 'jobs',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./jobs/job-list/job-list').then(m => m.JobListComponent)
  },
  {
    path: 'jobs/post',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./jobs/job-post/job-post').then(m => m.JobPostComponent)
  },
  {
    path: 'jobs/my-postings',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./jobs/my-postings/my-postings').then(m => m.MyPostingsComponent)
  },
  {
    path: 'jobs/:jobId/review',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./reviews/user-reviews/user-reviews').then(m => m.UserReviewsComponent)
  },
  {
    path: 'jobs/:id',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./jobs/job-detail/job-detail').then(m => m.JobDetailComponent)
  },
  {
    path: 'proposals/my-bids',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./proposals/my-bids/my-bids').then(m => m.MyBidsComponent)
  },
  {
    path: 'proposals/submit/:jobId',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./proposals/submit-proposal/submit-proposal').then(m => m.SubmitProposalComponent)
  },
  {
    path: 'reviews/user/:id',
    loadComponent: () =>
      import('./reviews/user-reviews/user-reviews').then(m => m.UserReviewsComponent)
  },
  {
    path: 'users/me',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./users/my-profile/my-profile').then(m => m.MyProfileComponent)
  },
  {
    path: 'users/:username',
    loadComponent: () =>
      import('./users/profile/profile').then(m => m.ProfileComponent)
  },
  { path: '**', redirectTo: '' }
];
