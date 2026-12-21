import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, HostListener, NgZone, OnDestroy, OnInit } from '@angular/core';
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
export class NvabarComponent implements OnInit, AfterViewInit, OnDestroy {
  isScrolled = false;
  isMenuOpen = false;
  activeSection = 'home';

  navLinks = [
    { id: 'home', label: 'Home', icon: 'home' },
    { id: 'about', label: 'About', icon: 'person' },
    { id: 'works', label: 'Projects', icon: 'grid' },
    { id: 'skills', label: 'Skills', icon: 'cpu' },
    { id: 'connect', label: 'Contact', icon: 'send' }
  ];

  private observer: IntersectionObserver | null = null;
  private readonly scrollListener = (): void => {
    const scrolled = window.scrollY > 24;
    if (scrolled === this.isScrolled) return;
    this.zone.run(() => {
      this.isScrolled = scrolled;
      this.cdr.markForCheck();
    });
  };

  constructor(
    private readonly zone: NgZone,
    private readonly cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.zone.runOutsideAngular(() => {
      window.addEventListener('scroll', this.scrollListener, { passive: true });
      this.scrollListener();
    });
  }

  ngAfterViewInit(): void {
    if (typeof IntersectionObserver === 'undefined') return;
    this.zone.runOutsideAngular(() => {
      this.observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter(entry => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (visible?.target?.id && visible.target.id !== this.activeSection) {
            this.zone.run(() => {
              this.activeSection = visible.target.id;
              this.cdr.markForCheck();
            });
          }
        },
        { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
      );

      for (const link of this.navLinks) {
        const el = document.getElementById(link.id);
        if (el) this.observer.observe(el);
      }
    });
  }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.scrollListener);
    this.observer?.disconnect();
  }

  @HostListener('window:resize')
  onWindowResize(): void {
    if (window.innerWidth > 900 && this.isMenuOpen) {
      this.isMenuOpen = false;
      this.cdr.markForCheck();
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.isMenuOpen) {
      this.closeMenu();
    }
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
    this.cdr.markForCheck();
  }

  closeMenu(): void {
    this.isMenuOpen = false;
    this.cdr.markForCheck();
  }
}
