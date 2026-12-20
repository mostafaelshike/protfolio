import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, NgZone, OnDestroy, ViewChild } from '@angular/core';
import { NvabarComponent } from './component/nvabar/nvabar.component';
import { HomeComponent } from './component/home/home.component';
import { AboutComponent } from './component/about/about.component';
import { MyskillsComponent } from './component/myskills/myskills.component';
import { WorksComponent } from './component/works/works.component';
import { ConnectComponent } from './component/connect/connect.component';
import { FooterComponent } from './component/footer/footer.component';
import { SvgIconComponent } from './shared/svg-icon.component';

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    NvabarComponent,
    HomeComponent,
    AboutComponent,
    MyskillsComponent,
    WorksComponent,
    ConnectComponent,
    FooterComponent,
    SvgIconComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements AfterViewInit, OnDestroy {
  scrollProgress = 0;

  @ViewChild('particlesCanvas', { static: true }) private particlesCanvas!: ElementRef<HTMLCanvasElement>;

  private animationFrameId: number | null = null;
  private resizeListener: (() => void) | null = null;
  private scrollFrameId: number | null = null;
  private readonly onScroll = (): void => {
    if (this.scrollFrameId !== null) return;

    this.scrollFrameId = requestAnimationFrame(() => {
      this.scrollFrameId = null;
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
      this.zone.run(() => {
        this.scrollProgress = progress;
        this.changeDetector.markForCheck();
      });
    });
  };

  constructor(
    private readonly zone: NgZone,
    private readonly changeDetector: ChangeDetectorRef
  ) {}

  ngAfterViewInit(): void {
    this.zone.runOutsideAngular(() => {
      window.addEventListener('scroll', this.onScroll, { passive: true });
      this.onScroll();
      this.initCanvasParticles();
    });
  }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.onScroll);
    if (this.scrollFrameId !== null) cancelAnimationFrame(this.scrollFrameId);
    if (this.animationFrameId !== null) cancelAnimationFrame(this.animationFrameId);
    if (this.resizeListener) window.removeEventListener('resize', this.resizeListener);
  }

  private initCanvasParticles(): void {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = this.particlesCanvas.nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const resizeCanvas = (): void => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    resizeCanvas();
    this.resizeListener = resizeCanvas;
    window.addEventListener('resize', resizeCanvas, { passive: true });

    const particles: Array<{ x: number; y: number; vx: number; vy: number; radius: number; gold: boolean }> = [];
    const count = Math.min(width > 768 ? 45 : 20, 55);

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        radius: Math.random() * 1.5 + 0.5,
        gold: Math.random() > 0.7
      });
    }

    let lastFrameTime = 0;
    const animate = (timestamp: number): void => {
      if (timestamp - lastFrameTime < 1000 / 30) {
        this.animationFrameId = requestAnimationFrame(animate);
        return;
      }
      lastFrameTime = timestamp;

      ctx.clearRect(0, 0, width, height);

      for (const particle of particles) {
        particle.x += particle.vx;
        particle.y += particle.vy;
        if (particle.x < 0 || particle.x > width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > height) particle.vy *= -1;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = particle.gold ? 'rgba(212, 175, 55, 0.35)' : 'rgba(122, 158, 58, 0.3)';
        ctx.fill();
      }

      this.animationFrameId = requestAnimationFrame(animate);
    };

    this.animationFrameId = requestAnimationFrame(animate);
  }
}
