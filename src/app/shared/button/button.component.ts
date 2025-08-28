import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-button',
  standalone: false,
  templateUrl: './button.component.html',
  styleUrl: './button.component.css',
})
export class ButtonComponent {
  @Input() variant: string = 'default';
  @Input() ariaLabel!: string;
  @Input() type: string = 'button';
  @Input() text: string = '';
  @Input() isDisabled: boolean = false;
}
