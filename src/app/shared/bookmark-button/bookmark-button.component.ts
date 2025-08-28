import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-bookmark-button',
  standalone: false,
  templateUrl: './bookmark-button.component.html',
  styleUrl: './bookmark-button.component.css',
})
export class BookmarkButtonComponent {
  isMarked: boolean = false;
}
