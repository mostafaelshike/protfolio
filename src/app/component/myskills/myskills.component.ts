import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface SkillItem {
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'tools';
  level: number; // percentage
  icon: string;
  description: string;
}

@Component({
  selector: 'app-myskills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './myskills.component.html',
  styleUrl: './myskills.component.css'
})
export class MyskillsComponent {
  selectedCategory: 'all' | 'frontend' | 'backend' | 'database' | 'tools' = 'all';

  skills: SkillItem[] = [
    { name: 'Angular 19', category: 'frontend', level: 95, icon: 'bi-patch-check-fill', description: 'Reactive Forms, Signals, RxJS, Routing, Lazy Loading & Component Architecture' },
    { name: 'TypeScript', category: 'frontend', level: 92, icon: 'bi-filetype-tsx', description: 'Strict Typing, Generics, Interfaces, Decorators & OOP Paradigms' },
    { name: 'RxJS', category: 'frontend', level: 90, icon: 'bi-arrow-repeat', description: 'Observables, BehaviorSubject, Custom Operators & Dynamic Data Streams' },
    { name: 'Bootstrap 5 / CSS3', category: 'frontend', level: 94, icon: 'bi-bootstrap-fill', description: 'Glassmorphism, Flexbox, CSS Grid, Custom Animations & Mobile Layouts' },

    { name: 'Node.js', category: 'backend', level: 90, icon: 'bi-node-plus-fill', description: 'Asynchronous I/O, Event Loop, File System & Server Optimization' },
    { name: 'Express.js', category: 'backend', level: 92, icon: 'bi-server', description: 'REST API Design, Middleware Chaining, Error Handling & Route Protection' },
    { name: 'JWT & Security', category: 'backend', level: 88, icon: 'bi-shield-lock-fill', description: 'Token Authentication, Password Hashing (bcrypt), Role-Based Authorization' },

    { name: 'MongoDB', category: 'database', level: 88, icon: 'bi-database-fill-check', description: 'Document Schemas, Indexing, Aggregation Pipelines & Cloud Atlas' },
    { name: 'Mongoose ODM', category: 'database', level: 90, icon: 'bi-diagram-3-fill', description: 'Data Modeling, Validation Hooks, Population & Virtuals' },

    { name: 'Git & GitHub', category: 'tools', level: 92, icon: 'bi-git', description: 'Version Control, Branching Workflows, Pull Requests & Code Reviews' },
    { name: 'Vercel Deployment', category: 'tools', level: 90, icon: 'bi-cloud-upload-fill', description: 'Continuous Deployment, Environment Config & Production Hosting' },
    { name: 'REST Architecture', category: 'tools', level: 95, icon: 'bi-hdd-network-fill', description: 'HTTP Verbs, Status Codes, JSON Payloads & OpenAPI Specifications' }
  ];

  setCategory(cat: 'all' | 'frontend' | 'backend' | 'database' | 'tools') {
    this.selectedCategory = cat;
  }

  get filteredSkills(): SkillItem[] {
    if (this.selectedCategory === 'all') {
      return this.skills;
    }
    return this.skills.filter(s => s.category === this.selectedCategory);
  }
}
