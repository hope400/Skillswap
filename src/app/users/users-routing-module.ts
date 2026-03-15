import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProfileComponent } from './profile/profile';
import { MyProfileComponent } from './my-profile/my-profile';

const routes: Routes = [
  { path: 'me', component: MyProfileComponent },
  { path: ':username', component: ProfileComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UsersRoutingModule {}
