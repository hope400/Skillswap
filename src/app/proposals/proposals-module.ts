import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProposalsRoutingModule } from './proposals-routing-module';
import { MyBidsComponent } from './my-bids/my-bids';
import { SubmitProposalComponent } from './submit-proposal/submit-proposal';

@NgModule({
  imports: [
    CommonModule,
    ProposalsRoutingModule,
    MyBidsComponent,
    SubmitProposalComponent
  ]
})
export class ProposalsModule {}
