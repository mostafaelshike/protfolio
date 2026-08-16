import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Project {
  id: string;
  title: string;
  category: 'all' | 'ecommerce' | 'dashboard' | 'agency';
  categoryLabel: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  features: string[];
  liveLink: string;
  githubLink: string;
  featured?: boolean;
}

@Component({
  selector: 'app-works',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './works.component.html',
  styleUrl: './works.component.css'
})
export class WorksComponent {
  selectedCategory: 'all' | 'ecommerce' | 'dashboard' | 'agency' = 'all';
  activeModalProject: Project | null = null;

  projects: Project[] = [
    {
      id: 'brain-tech',
      title: 'Brain Tech | Next-Gen IT & Software Solutions',
      category: 'agency',
      categoryLabel: 'Software & IT Solutions',
      description: 'A modern enterprise platform for IT agency solutions featuring service grids, client inquiries, and high-performance UI.',
      longDescription: 'Brain Tech is an all-in-one corporate technology agency platform built to showcase next-generation software services, digital transformation pipelines, and custom IT infrastructure. Includes interactive contact tools and responsive layouts.',
      image: 'assets/Capture.PNG',
      tags: ['HTML5/CSS3', 'Bootstrap 5', 'JavaScript ES6+', 'UI/UX', 'Vercel'],
      features: [
        'Interactive IT service showcases & tech stack grids',
        'Responsive glassmorphism design optimized for mobile & desktop',
        'Direct customer contact integration & lead generation form',
        'High-speed page loads with lightweight bundle footprint'
      ],
      liveLink: 'https://brain-teal-nine.vercel.app/',
      githubLink: 'https://github.com/mostafaelshike',
      featured: true
    },
    {
      id: 'shoppro',
      title: 'Shoppro | Enterprise E-Commerce Platform',
      category: 'ecommerce',
      categoryLabel: 'Angular E-Commerce',
      description: 'Comprehensive online shopping web app with cart state management, category filters, fast checkout flow, and reactive RxJS streams.',
      longDescription: 'Shoppro is an end-to-end e-commerce solution engineered with Angular 19 and RxJS. It provides dynamic product cataloging, reactive cart persistence, instant search filtering, and responsive item view models.',
      image: '../../../assets/6008038023494307482 (1).jpg',
      tags: ['Angular 19', 'TypeScript', 'RxJS', 'E-Commerce', 'Bootstrap 5'],
      features: [
        'Reactive shopping cart state managed via RxJS BehaviorSubjects',
        'Instant product filtering, category search & price range sorting',
        'Optimized lazy-loaded route modules for lightning-fast loads',
        'Full checkout flow mockup with form validation'
      ],
      liveLink: 'https://ecomerce-eta-seven.vercel.app',
      githubLink: 'https://github.com/mostafaelshike/ecomerce',
      featured: true
    },
    {
      id: 'dashbord-coza',
      title: 'Executive Dashboard Coza | Admin Analytics',
      category: 'dashboard',
      categoryLabel: 'Admin & Analytics',
      description: 'Advanced executive dashboard featuring live data visualization, user role authorization, server metric monitoring, and data tables.',
      longDescription: 'A full-featured administrative control suite designed for business intelligence, monitoring user management logs, server stats, transaction summaries, and system permissions with protected authentication routes.',
      image: 'assets/Capture11.PNG',
      tags: ['Angular', 'Dashboard', 'Analytics', 'Charts', 'JWT Auth'],
      features: [
        'Live statistical charts & revenue analytics overview',
        'Protected authentication login (Demo: mostafa@1email.com / 2372004)',
        'Server status monitoring & user permission management',
        'Custom data tables with pagination and search'
      ],
      liveLink: 'https://dashbord-coza.vercel.app/login',
      githubLink: 'https://github.com/mostafaelshike/Dashbord-coza',
      featured: true
    }
  ];

  setCategory(cat: 'all' | 'ecommerce' | 'dashboard' | 'agency') {
    this.selectedCategory = cat;
  }

  get filteredProjects(): Project[] {
    if (this.selectedCategory === 'all') {
      return this.projects;
    }
    return this.projects.filter(p => p.category === this.selectedCategory);
  }

  openModal(project: Project) {
    this.activeModalProject = project;
    document.body.style.overflow = 'hidden';
  }

  closeModal() {
    this.activeModalProject = null;
    document.body.style.overflow = '';
  }
}
