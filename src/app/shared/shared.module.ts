import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from './button/button.component';
import { ProgressBarComponent } from './progress-bar/progress-bar.component';
import { CardComponent } from './card/card.component';
import { BookmarkButtonComponent } from './bookmark-button/bookmark-button.component';

@NgModule({
  declarations: [
    ButtonComponent,
    ProgressBarComponent,
    CardComponent,
    BookmarkButtonComponent,
  ],
  imports: [CommonModule],
  exports: [
    ButtonComponent,
    BookmarkButtonComponent,
    ProgressBarComponent,
    CardComponent,
  ],
})
export class SharedModule {}
