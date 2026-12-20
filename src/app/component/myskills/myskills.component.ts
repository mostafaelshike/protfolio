import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SvgIconComponent } from '../../shared/svg-icon.component';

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
  imports: [CommonModule, SvgIconComponent],
  templateUrl: './myskills.component.html',
  styleUrl: './myskills.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MyskillsComponent {
  selectedCategory: 'all' | 'frontend' | 'backend' | 'database' | 'tools' = 'all';

  skills: SkillItem[] = [
    { name: 'Angular 19', category: 'frontend', level: 95, icon: 'check', description: 'Reactive Forms, Signals, RxJS, Routing, Lazy Loading & Component Architecture' },
    { name: 'TypeScript', category: 'frontend', level: 92, icon: 'code', description: 'Strict Typing, Generics, Interfaces, Decorators & OOP Paradigms' },
    { name: 'RxJS', category: 'frontend', level: 90, icon: 'repeat', description: 'Observables, BehaviorSubject, Custom Operators & Dynamic Data Streams' },
    { name: 'Bootstrap 5 / CSS3', category: 'frontend', level: 94, icon: 'layers', description: 'Glassmorphism, Flexbox, CSS Grid, Custom Animations & Mobile Layouts' },

    { name: 'Node.js', category: 'backend', level: 90, icon: 'node', description: 'Asynchronous I/O, Event Loop, File System & Server Optimization' },
    { name: 'Express.js', category: 'backend', level: 92, icon: 'server', description: 'REST API Design, Middleware Chaining, Error Handling & Route Protection' },
    { name: 'JWT & Security', category: 'backend', level: 88, icon: 'shield', description: 'Token Authentication, Password Hashing (bcrypt), Role-Based Authorization' },

    { name: 'MongoDB', category: 'database', level: 88, icon: 'database', description: 'Document Schemas, Indexing, Aggregation Pipelines & Cloud Atlas' },
    { name: 'Mongoose ODM', category: 'database', level: 90, icon: 'network', description: 'Data Modeling, Validation Hooks, Population & Virtuals' },

    { name: 'Git & GitHub', category: 'tools', level: 92, icon: 'git', description: 'Version Control, Branching Workflows, Pull Requests & Code Reviews' },
    { name: 'Vercel Deployment', category: 'tools', level: 90, icon: 'cloud', description: 'Continuous Deployment, Environment Config & Production Hosting' },
    { name: 'REST Architecture', category: 'tools', level: 95, icon: 'network', description: 'HTTP Verbs, Status Codes, JSON Payloads & OpenAPI Specifications' }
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
