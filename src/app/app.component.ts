import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, NgZone, OnDestroy } from '@angular/core';
import { NvabarComponent } from './component/nvabar/nvabar.component';
import { HomeComponent } from './component/home/home.component';
import { AboutComponent } from './component/about/about.component';
import { MyskillsComponent } from './component/myskills/myskills.component';
import { WorksComponent } from './component/works/works.component';
import { ConnectComponent } from './component/connect/connect.component';
import { FooterComponent } from './component/footer/footer.component';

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
    FooterComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements AfterViewInit, OnDestroy {
  scrollProgress = 0;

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
    });
  }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.onScroll);
    if (this.scrollFrameId !== null) cancelAnimationFrame(this.scrollFrameId);
  }
}
