import { Component, Input } from '@angular/core';
import { Icons } from '../icons/icons';

@Component({
  selector: 'app-page-header',
  templateUrl: './page-header.html',
  styleUrl: './page-header.css',
  imports: [Icons],
})
export class PageHeader {
  @Input() title!: string;
}
