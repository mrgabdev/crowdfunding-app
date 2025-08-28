import { Component, Input } from '@angular/core';

type CardTag = 'div' | 'section' | 'article';

@Component({
  selector: 'app-card',
  standalone: false,
  templateUrl: './card.component.html',
  styleUrl: './card.component.css',
})
export class CardComponent {
  @Input() customClass:
    | string
    | string[]
    | Set<string>
    | { [klass: string]: any } = '';

  @Input() tag: CardTag = 'div';
}
