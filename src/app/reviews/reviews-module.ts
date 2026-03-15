import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReviewsRoutingModule } from './reviews-routing-module';
import { UserReviewsComponent } from './user-reviews/user-reviews';

@NgModule({
  imports: [
    CommonModule,
    ReviewsRoutingModule,
    UserReviewsComponent
  ]
})
export class ReviewsModule {}