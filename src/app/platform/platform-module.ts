import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlatformRoutingModule } from './platform-routing-module';
import { HomeComponent } from './home/home';

@NgModule({
  imports: [
    CommonModule,
    PlatformRoutingModule,
    HomeComponent
  ]
})
export class PlatformModule {}