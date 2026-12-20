import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SvgIconComponent } from '../../shared/svg-icon.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, SvgIconComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent implements OnInit, OnDestroy {
  titles = [
    'Full Stack MEAN Developer',
    'Angular & RxJS Specialist',
    'Node.js REST API Architect',
    'NoSQL MongoDB Engineer'
  ];

  currentTitleIndex = 0;
  displayedTitle = '';
  private isDeleting = false;
  private typingTimeout: ReturnType<typeof setTimeout> | null = null;

  constructor(private readonly cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    const prefersReduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      this.displayedTitle = this.titles[0];
      return;
    }
    this.startTypingEffect();
  }

  ngOnDestroy(): void {
    if (this.typingTimeout) clearTimeout(this.typingTimeout);
  }

  private startTypingEffect(): void {
    const currentFullText = this.titles[this.currentTitleIndex];
    let delay = 85;

    if (this.isDeleting) {
      this.displayedTitle = currentFullText.substring(0, this.displayedTitle.length - 1);
      delay = 40;
    } else {
      this.displayedTitle = currentFullText.substring(0, this.displayedTitle.length + 1);
      delay = 85;
    }

    if (!this.isDeleting && this.displayedTitle === currentFullText) {
      delay = 2200;
      this.isDeleting = true;
    } else if (this.isDeleting && this.displayedTitle === '') {
      this.isDeleting = false;
      this.currentTitleIndex = (this.currentTitleIndex + 1) % this.titles.length;
      delay = 360;
    }

    this.cdr.markForCheck();
    this.typingTimeout = setTimeout(() => this.startTypingEffect(), delay);
  }
}
