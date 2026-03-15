import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MyBidsComponent } from './my-bids/my-bids';
import { SubmitProposalComponent } from './submit-proposal/submit-proposal';

const routes: Routes = [
  { path: 'my-bids', component: MyBidsComponent },
  { path: 'submit/:jobId', component: SubmitProposalComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProposalsRoutingModule {}
