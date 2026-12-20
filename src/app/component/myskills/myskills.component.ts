import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SvgIconComponent } from '../../shared/svg-icon.component';

interface SkillItem {
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'tools';
  icon: string;
  description: string;
  core?: boolean;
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

  categories: Array<{ id: 'all' | 'frontend' | 'backend' | 'database' | 'tools'; label: string }> = [
    { id: 'all', label: 'All' },
    { id: 'frontend', label: 'Front-End' },
    { id: 'backend', label: 'Back-End' },
    { id: 'database', label: 'Database' },
    { id: 'tools', label: 'Tools' }
  ];

  skills: SkillItem[] = [
    { name: 'Angular 19', category: 'frontend', icon: 'check', core: true, description: 'Reactive Forms, Signals, RxJS, Routing, Lazy Loading & Component Architecture' },
    { name: 'TypeScript', category: 'frontend', icon: 'code', core: true, description: 'Strict Typing, Generics, Interfaces, Decorators & OOP Paradigms' },
    { name: 'RxJS', category: 'frontend', icon: 'repeat', description: 'Observables, BehaviorSubject, Custom Operators & Dynamic Data Streams' },
    { name: 'Bootstrap 5 / CSS3', category: 'frontend', icon: 'layers', description: 'Responsive Grids, Flexbox, CSS Grid, Custom Animations & Mobile Layouts' },

    { name: 'Node.js', category: 'backend', icon: 'node', core: true, description: 'Asynchronous I/O, Event Loop, File System & Server Optimization' },
    { name: 'Express.js', category: 'backend', icon: 'server', core: true, description: 'REST API Design, Middleware Chaining, Error Handling & Route Protection' },
    { name: 'JWT & Security', category: 'backend', icon: 'shield', description: 'Token Authentication, Password Hashing (bcrypt), Role-Based Authorization' },

    { name: 'MongoDB', category: 'database', icon: 'database', core: true, description: 'Document Schemas, Indexing, Aggregation Pipelines & Cloud Atlas' },
    { name: 'Mongoose ODM', category: 'database', icon: 'network', description: 'Data Modeling, Validation Hooks, Population & Virtuals' },

    { name: 'Git & GitHub', category: 'tools', icon: 'git', description: 'Version Control, Branching Workflows, Pull Requests & Code Reviews' },
    { name: 'Vercel Deployment', category: 'tools', icon: 'cloud', description: 'Continuous Deployment, Environment Config & Production Hosting' },
    { name: 'REST Architecture', category: 'tools', icon: 'network', description: 'HTTP Verbs, Status Codes, JSON Payloads & OpenAPI Specifications' }
  ];

  setCategory(cat: 'all' | 'frontend' | 'backend' | 'database' | 'tools'): void {
    this.selectedCategory = cat;
  }

  get filteredSkills(): SkillItem[] {
    if (this.selectedCategory === 'all') {
      return this.skills;
    }
    return this.skills.filter(s => s.category === this.selectedCategory);
  }
}
