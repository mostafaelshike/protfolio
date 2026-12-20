import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SvgIconComponent } from '../../shared/svg-icon.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, SvgIconComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AboutComponent {
  personalInfo = [
    { icon: 'person', label: 'Name', value: 'Mostafa Elshike' },
    { icon: 'email', label: 'Email', value: '<a href="mailto:mostafaahmed2372004@gmail.com" class="email-link">mostafaahmed2372004@gmail.com</a>' },
    { icon: 'location', label: 'Location', value: 'Cairo, Egypt' },
    { icon: 'translate', label: 'Languages', value: 'Arabic / English' }
  ];

  timeline = [
    { year: '2024 — Now', title: 'Full Stack MEAN Developer', description: 'Building production-grade web apps with Angular 19, Node.js, and MongoDB. Deployed 3+ live projects on Vercel.' },
    { year: '2023 — 2024', title: 'Frontend & Backend Mastery', description: 'Deep dive into RxJS reactive patterns, REST API architecture, JWT authentication, and MongoDB aggregation pipelines.' },
    { year: '2022 — 2023', title: 'Started the Journey', description: 'Learned HTML, CSS, JavaScript fundamentals and discovered passion for full-stack web development.' }
  ];

  stackCards = [
    { icon: 'database', title: 'MongoDB', description: 'Designing efficient NoSQL structures, indexing strategies, and aggregation pipelines.', featured: false },
    { icon: 'shield', title: 'Angular', description: 'Developing scalable SPAs with RxJS, Signals, and modular component architecture.', featured: true },
    { icon: 'server', title: 'Node & Express', description: 'Building secure RESTful APIs, middleware chains, and real-time server logic.', featured: false }
  ];
}
