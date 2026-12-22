import { ChangeDetectionStrategy, Component, HostListener, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SvgIconComponent } from '../../shared/svg-icon.component';

export interface Project {
  id: string;
  title: string;
  category: 'all' | 'ecommerce' | 'dashboard' | 'agency';
  categoryLabel: string;
  description: string;
  longDescription: string;
  image: string;
  gallery?: { label: string; image: string }[];
  tags: string[];
  features: string[];
  liveLink: string;
  githubLink?: string;
  backendLink?: string;
  dashboardLink?: string;
  dashboardGithubLink?: string;
  dashboardCredentials?: { email: string; password: string };
  featured?: boolean;
}

@Component({
  selector: 'app-works',
  standalone: true,
  imports: [CommonModule, SvgIconComponent],
  templateUrl: './works.component.html',
  styleUrl: './works.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class WorksComponent implements OnDestroy {
  selectedCategory: 'all' | 'ecommerce' | 'dashboard' | 'agency' = 'all';
  activeModalProject: Project | null = null;

  projects: Project[] = [
    {
      id: 'medical-marketplace',
      title: 'SOUQ TEBI',
      category: 'ecommerce',
      categoryLabel: 'Arabic Medical Marketplace & Admin Dashboard',
      description: 'An Arabic medical-supplies marketplace with a customer storefront, admin dashboard, and backend API.',
      longDescription: 'SOUQ TEBI is an Arabic RTL marketplace for medical equipment and supplies. It brings the customer storefront and an administration dashboard together, with a backend API powering the platform.',
      image: 'assets/project-medical-marketplace-storefront.png',
      gallery: [
        { label: 'Storefront', image: 'assets/project-medical-marketplace-storefront.png' },
        { label: 'Admin Dashboard', image: 'assets/project-medical-marketplace-dashboard.png' }
      ],
      tags: ['Arabic RTL', 'Medical Supplies', 'E-Commerce', 'Dashboard'],
      features: [
        'Arabic RTL storefront for medical equipment and supplies',
        'Product search and online shopping experience',
        'Admin dashboard for products, inventory, categories, orders, and customers',
        'Sales analytics and order-status overview',
        'Connected storefront, admin dashboard, and backend API'
      ],
      liveLink: 'https://medical-phi-three.vercel.app/',
      backendLink: 'https://github.com/mostafaelshike/Medical-marketplace-backend',
      dashboardLink: 'https://medical-marketplace-dashbord.vercel.app/dashboard/Home',
      featured: true
    },
    {
      id: 'zain-online',
      title: 'ZAIN ONLINE',
      category: 'ecommerce',
      categoryLabel: 'Beauty E-Commerce & Dashboard',
      description: 'A complete Arabic beauty and cosmetics storefront with an integrated administration dashboard.',
      longDescription: 'ZAIN ONLINE is an Arabic e-commerce experience for beauty, skincare, cosmetics, and personal care products. The platform includes a polished RTL storefront and an administration dashboard for managing sales, products, customers, orders, and store operations.',
      image: 'assets/project-zobire-storefront.png',
      gallery: [
        { label: 'Storefront', image: 'assets/project-zobire-storefront.png' },
        { label: 'Admin Dashboard', image: 'assets/project-zobire-dashboard.png' }
      ],
      tags: ['Arabic RTL', 'Beauty', 'E-Commerce', 'Dashboard'],
      features: [
        'Responsive Arabic storefront for beauty and cosmetics',
        'Shopping sections for products, offers, and skincare',
        'Admin dashboard for statistics, orders, products, and customers',
        'Dashboard login: 01120892243 / 123456789',
        'Connected storefront, dashboard, and backend services'
      ],
      liveLink: 'https://frontelzobire-one.vercel.app/',
      githubLink: 'https://github.com/mostafaelshike/frontelzobire',
      backendLink: 'https://github.com/mostafaelshike/backeelzobire',
      dashboardLink: 'https://dashbord-coza.vercel.app/',
      dashboardGithubLink: 'https://github.com/mostafaelshike/Dashbord-coza',
      dashboardCredentials: {
        email: '01120892243',
        password: '123456789'
      },
      featured: true
    },
    {
      id: 'coza-store',
      title: 'COZA STORE',
      category: 'ecommerce',
      categoryLabel: 'E-Commerce & Admin Dashboard',
      description: 'A complete fashion storefront and admin dashboard for products, orders, users, reports, and payments.',
      longDescription: 'COZA STORE is a full-stack e-commerce platform built for a modern clothing brand. It combines a polished customer storefront with a protected administration console for managing the live catalog, recorded orders, payments, users, reports, and store settings.',
      image: 'assets/project-coza-storefront.png',
      gallery: [
        { label: 'Storefront', image: 'assets/project-coza-storefront.png' },
        { label: 'Admin Dashboard', image: 'assets/project-coza-dashboard.png' }
      ],
      tags: ['E-Commerce', 'Angular', 'Dashboard', 'Full-Stack'],
      features: [
        'Responsive fashion storefront with product shopping experience',
        'Admin dashboard for products, orders, users, and reports',
        'Live product catalog and payment analytics',
        'Dashboard demo login: mostafa@email.com / 12345678',
        'Connected frontend, dashboard, and backend services'
      ],
      liveLink: 'https://coza-store-front.vercel.app/',
      githubLink: 'https://github.com/mostafaelshike/Coza-Store-front',
      backendLink: 'https://github.com/mostafaelshike/Backcozestore',
      dashboardLink: 'http://dashbordcozastore.vercel.app/login',
      dashboardGithubLink: 'https://github.com/mostafaelshike/BASHBORDCOZASTORE',
      dashboardCredentials: {
        email: 'mostafa@email.com',
        password: '12345678'
      },
      featured: true
    },
    {
      id: 'carco',
      title: 'CARCO',
      category: 'dashboard',
      categoryLabel: 'Full-Stack Car Marketplace',
      description: 'Complete car marketplace project combining a modern customer-facing frontend, an admin dashboard, and a secure ASP.NET backend.',
      longDescription: 'CARCO is a full-stack car marketplace that connects customers with vehicle listings through a polished frontend and gives administrators full control through a dedicated dashboard. The backend repository contains the API and server-side business logic that power the platform.',
      image: 'assets/project-carco-frontend.png',
      gallery: [
        { label: 'Frontend', image: 'assets/project-carco-frontend.png' },
        { label: 'Dashboard', image: 'assets/project-carco-dashboard.png' }
      ],
      tags: ['Frontend', 'Dashboard', 'ASP.NET', 'Full-Stack'],
      features: [
        'Responsive car marketplace frontend with search and browsing',
        'Protected admin dashboard for managing the marketplace',
        'Dashboard demo login: ali@email.com / 123456789',
        'Full backend API and server-side logic published on GitHub'
      ],
      liveLink: 'https://carcoweb.vercel.app',
      githubLink: 'https://github.com/mostafaelshike/carcoweb',
      backendLink: 'https://github.com/mostafaelshike/carcobackend',
      dashboardLink: 'https://carcodashbord.vercel.app',
      dashboardCredentials: {
        email: 'ali@email.com',
        password: '123456789'
      },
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
    document.body.classList.add('modal-open');
    document.body.style.overflow = 'hidden';
  }

  closeModal() {
    this.activeModalProject = null;
    document.body.classList.remove('modal-open');
    document.body.style.overflow = '';
  }

  @HostListener('document:keydown.escape')
  onEscapePressed(): void {
    if (this.activeModalProject) {
      this.closeModal();
    }
  }

  ngOnDestroy(): void {
    document.body.classList.remove('modal-open');
    document.body.style.overflow = '';
  }
}
