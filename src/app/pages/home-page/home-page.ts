import { afterEveryRender, afterNextRender, Component, effect, signal } from '@angular/core';
import { HeadTitle } from '../../components/head-title/head-title';

// https://angular.dev/guide/components/lifecycle

const log = (...messages: string[]) => {
  console.log(`${messages[0]} %c${messages.slice(1).join(' ')}`, 'color: blue; font-weight: bold;');
}
@Component({
  selector: 'app-home-page',
  imports: [HeadTitle],
  templateUrl: './home-page.html',
})
export class HomePage {

  traditionalProperty = 'Irra';
  signalProperty = signal('Irra');

  constructor() {
    log('HomePage constructor');

    // setTimeout(() => {
    //   this.traditionalProperty = 'Irra Vazquez';
    //   console.log('HomePage traditionalProperty', this.traditionalProperty);

    //   setTimeout(() => {
    //     this.signalProperty.set('Irra Vazquez');
    //   }, 2000);
    // }, 3000);
  }

  changeTraditionalProperty() {
    this.traditionalProperty = 'Irra Vazquez';
  }

  changeSignalProperty() {
    this.signalProperty.set('Irra Vazquez');
  }

  basicEffect = effect((onCleanup) => {
    log('HomePage basicEffect', 'Disparar efectos secundarios');
    onCleanup(() => {
      log('HomePage basicEffect cleanup', 'Cuando el efeecto se va a destruir');
    });
  });

  ngOnInit(): void {
    log('HomePage ngOnInit', '');
  }

  ngOnChanges(): void {
    log('HomePage ngOnChanges');
  }

  ngDoCheck(): void {
    log('HomePage ngDoCheck');
  }

  ngAfterContentInit(): void {
    log('HomePage ngAfterContentInit');
  }

  ngAfterContentChecked(): void {
    log('HomePage ngAfterContentChecked');
  }

  ngAfterViewInit(): void {
    log('HomePage ngAfterViewInit');
  }

  ngAfterViewChecked(): void {
    log('HomePage ngAfterViewChecked');
  }

  afterNextRender = afterNextRender(() => {
    log('HomePage afterNextRender', 'Runs once the next time that all components have been rendered to the DOM');
  });

  afterEveryRender = afterEveryRender(() => {
    log('HomePage afterEveryRender', 'Runs every time that all components have been rendered to the DOM');
  });

  ngOnDestroy(): void {
    log('HomePage ngOnDestroy');
  }
}
