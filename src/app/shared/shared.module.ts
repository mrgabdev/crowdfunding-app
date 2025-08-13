import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from './button/button.component';
import { ProgressBarComponent } from './progress-bar/progress-bar.component';
import { BadgeComponent } from './badge/badge.component';
import { CardComponent } from './card/card.component';



@NgModule({
  declarations: [
    ButtonComponent,
    ProgressBarComponent,
    BadgeComponent,
    CardComponent
  ],
  imports: [
    CommonModule
  ]
})
export class SharedModule { }
