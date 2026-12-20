import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-icon',
  standalone: true,
  template: `
    <svg class="svg-icon" aria-hidden="true" focusable="false">
      <use [attr.href]="'assets/icons.svg#' + name"></use>
    </svg>
  `
})
export class SvgIconComponent {
  @Input({ required: true }) name!: string;
}
