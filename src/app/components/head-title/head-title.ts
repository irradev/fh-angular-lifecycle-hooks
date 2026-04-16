import { Component, input, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-head-title',
  imports: [],
  template: `
    <h1 class="text-4xl font-bold mb-2">{{ title() }}</h1>
    <hr class="mb-4"/>
  `,
})
export class HeadTitle implements OnChanges {
  public title = input.required<string>();

  ngOnChanges(changes: SimpleChanges) {
    console.log('HeadTitle ngOnChanges');

    // También se puede iterar con un for para mostrar los cambios de todas las propiedades
    if (changes['title']) {
      console.log(`Previous: ${changes['title'].previousValue}`);
      console.log(`Current: ${changes['title'].currentValue}`);
      console.log(`Is first ${changes['title'].firstChange}`);
    }
  }
}
