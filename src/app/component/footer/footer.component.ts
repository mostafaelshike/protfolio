import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SvgIconComponent } from '../../shared/svg-icon.component';

@Component({
  selector: 'app-footer',
  imports: [SvgIconComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FooterComponent {

}
