import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { IconTypes } from './icons.types';

@Component({
  selector: 'app-icons',
  imports: [CommonModule],
  templateUrl: './icons.html',
  styleUrl: './icons.css',
})
export class Icons {
  @Input() icon!: IconTypes;
  @Input() size = 24;
}
