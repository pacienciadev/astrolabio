import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PageHeader } from './components/page-header/page-header';
import { PercentageOfCategoryPins } from './components/percentage-of-category-pins/percentage-of-category-pins';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PageHeader, PercentageOfCategoryPins],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('astrolabio');
}
