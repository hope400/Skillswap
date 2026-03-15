import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JobsRoutingModule } from './jobs-routing-module';
import { JobListComponent } from './job-list/job-list';
import { JobDetailComponent } from './job-detail/job-detail';
import { JobPostComponent } from './job-post/job-post';
import { MyPostingsComponent } from './my-postings/my-postings';

@NgModule({
  imports: [
    CommonModule,
    JobsRoutingModule,
    JobListComponent,
    JobDetailComponent,
    JobPostComponent,
    MyPostingsComponent
  ]
})
export class JobsModule {}
