import { Component, Input } from '@angular/core';
import { Icons } from '../icons/icons';
import { IconTypes } from '../icons/icons.types';

@Component({
  selector: 'app-percentage-of-category-pins',
  imports: [Icons],
  templateUrl: './percentage-of-category-pins.html',
  styleUrl: './percentage-of-category-pins.css',
})
export class PercentageOfCategoryPins {
  @Input() icon!: IconTypes;
  @Input() label!: string;
  @Input() value!: number;
  @Input() porcentage!: number;

  get porcentageValue(): number {
    return this.calcOfValuePercentage();
  }

  calcOfValuePercentage(): number {
    return (this.porcentage / 100) * this.value;
  }
}
