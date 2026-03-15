import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { JobListComponent } from './job-list/job-list';
import { JobDetailComponent } from './job-detail/job-detail';
import { JobPostComponent } from './job-post/job-post';
import { MyPostingsComponent } from './my-postings/my-postings';

const routes: Routes = [
  { path: '', component: JobListComponent },
  { path: 'post', component: JobPostComponent },
  { path: 'my-postings', component: MyPostingsComponent },
  { path: ':id', component: JobDetailComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class JobsRoutingModule {}
