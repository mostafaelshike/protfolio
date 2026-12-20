import { ChangeDetectionStrategy, Component, HostListener, NgZone, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SvgIconComponent } from '../../shared/svg-icon.component';

@Component({
  selector: 'app-nvabar',
  standalone: true,
  imports: [CommonModule, SvgIconComponent],
  templateUrl: './nvabar.component.html',
  styleUrl: './nvabar.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NvabarComponent implements OnInit, OnDestroy {
  isScrolled = false;
  isMenuOpen = false;
  private readonly scrollListener = (): void => {
    const scrolled = window.scrollY > 20;
    if (scrolled === this.isScrolled) return;
    this.zone.run(() => {
      this.isScrolled = scrolled;
    });
  };

  constructor(private readonly zone: NgZone) {}

  ngOnInit(): void {
    this.zone.runOutsideAngular(() => {
      window.addEventListener('scroll', this.scrollListener, { passive: true });
      this.scrollListener();
    });
  }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.scrollListener);
  }

  @HostListener('window:resize', [])
  onWindowResize() {
    if (window.innerWidth > 991) {
      this.isMenuOpen = false;
    }
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu() {
    this.isMenuOpen = false;
  }
}