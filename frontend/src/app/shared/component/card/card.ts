import { Component, input, contentChild, ElementRef, effect } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-card',
  styleUrl: './card.scss',
  templateUrl: './card.html',
})
export class Card {
  readonly accentColor = input<string>('#6366f1')

  private readonly projectedTitle =
  contentChild<ElementRef<HTMLHeadingElement>>(
    'cardTitle'
  );

  constructor() {

    effect(() => {

      const title = this.projectedTitle()
        ?.nativeElement.textContent?.trim();

      if (title) {
        console.log('Projected title:', title);
      }

    });

  }
}
