import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  personalInfo = [
    { icon: 'bi-person', label: 'Name', value: 'Mostafa Elshike' },
    { icon: 'bi-envelope', label: 'Email', value: '<a href="mailto:mostafaahmed2372004@gmail.com" class="email-link">mostafaahmed2372004@gmail.com</a>' },
    { icon: 'bi-geo-alt', label: 'Location', value: 'Cairo, Egypt' },
    { icon: 'bi-translate', label: 'Languages', value: 'Arabic / English' }
  ];

  timeline = [
    { year: '2024 — Now', title: 'Full Stack MEAN Developer', description: 'Building production-grade web apps with Angular 19, Node.js, and MongoDB. Deployed 3+ live projects on Vercel.' },
    { year: '2023 — 2024', title: 'Frontend & Backend Mastery', description: 'Deep dive into RxJS reactive patterns, REST API architecture, JWT authentication, and MongoDB aggregation pipelines.' },
    { year: '2022 — 2023', title: 'Started the Journey', description: 'Learned HTML, CSS, JavaScript fundamentals and discovered passion for full-stack web development.' }
  ];

  stackCards = [
    { icon: 'bi-database-check', title: 'MongoDB', description: 'Designing efficient NoSQL structures, indexing strategies, and aggregation pipelines.', featured: false },
    { icon: 'bi-shield-check', title: 'Angular', description: 'Developing scalable SPAs with RxJS, Signals, and modular component architecture.', featured: true },
    { icon: 'bi-server', title: 'Node & Express', description: 'Building secure RESTful APIs, middleware chains, and real-time server logic.', featured: false }
  ];
}
