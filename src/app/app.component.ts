import { Component, HostListener, OnInit } from '@angular/core';
import { NvabarComponent } from './component/nvabar/nvabar.component';
import { HomeComponent } from './component/home/home.component';
import { AboutComponent } from './component/about/about.component';
import { MyskillsComponent } from './component/myskills/myskills.component';
import { WorksComponent } from './component/works/works.component';
import { ConnectComponent } from './component/connect/connect.component';
import { FooterComponent } from './component/footer/footer.component';
import AOS from 'aos';

@Component({
  selector: 'app-root',
  standalone: true,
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
export class AppComponent implements OnInit {
  title = 'Mostafa Elshike | Portfolio';
  scrollProgress = 0;
  mouseX = -500;
  mouseY = -500;

  @HostListener('window:scroll', [])
  onScroll(): void {
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    this.scrollProgress = height > 0 ? (winScroll / height) * 100 : 0;
  }

  @HostListener('mousemove', ['$event'])
  onMouseMove(e: MouseEvent): void {
    this.mouseX = e.clientX;
    this.mouseY = e.clientY;
  }

  ngOnInit(): void {
    AOS.init({
      duration: 1000,
      easing: 'ease-out-cubic',
      once: true,
      offset: 80
    });
    this.initCanvasParticles();
  }

  initCanvasParticles(): void {
    setTimeout(() => {
      const canvas = document.getElementById('particles-canvas') as HTMLCanvasElement;
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      let width = (canvas.width = window.innerWidth);
      let height = (canvas.height = window.innerHeight);

      window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      });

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

      const animate = () => {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = p.gold ? 'rgba(212, 175, 55, 0.35)' : 'rgba(122, 158, 58, 0.3)';
          ctx.fill();
        }

        requestAnimationFrame(animate);
      };

      animate();
    }, 300);
  }
}
