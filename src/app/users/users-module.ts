import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsersRoutingModule } from './users-routing-module';
import { ProfileComponent } from './profile/profile';
import { MyProfileComponent } from './my-profile/my-profile';

@NgModule({
  imports: [
    CommonModule,
    UsersRoutingModule,
    ProfileComponent,
    MyProfileComponent
  ]
})
export class UsersModule {}
