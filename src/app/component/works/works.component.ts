import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-works',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './works.component.html',
  styleUrl: './works.component.css'
})
export class WorksComponent {
  projects = [
    {
      title: 'E-Commerce Platform (Shoppro)',
      description: 'A comprehensive e-commerce platform for product shopping featuring a browsing system, shopping cart, and attractive UI designs with a seamless user experience.',
      image: '../../../assets/Capture22.PNG',
      tags: ['Angular', 'TypeScript', 'E-Commerce', 'UI/UX'],
      liveLink: 'https://ecomerce-eta-seven.vercel.app',
      githubLink: 'https://github.com/mostafaelshike/ecomerce' // رابط متجر الكود
    },
    {
      title: 'Executive Dashboard',
      description: 'An advanced administrative dashboard for displaying statistics, live analytics, server monitoring,///email:mostafa@1email.com  //password:2372004',
      image: '../../../assets/Capture11.PNG',
      tags: ['Angular', 'Dashboard', 'Analytics', 'Charts'],
      liveLink: 'https://dashbord-coza.vercel.app/login',
      githubLink: 'https://github.com/mostafaelshike/Dashbord-coza' // رابط الداشبورد الكود
    },
     {
      title: 'Executive Dashboard',
      description: 'An advanced administrative dashboard for displaying statistics, live analytics, server monitoring,///email:mostafa@1email.com  //password:2372004',
      image: '../../../assets/Capture.PNG',
      tags: ['Angular', 'Dashboard', 'Analytics', 'Charts'],
      liveLink: 'https://brain-teal-nine.vercel.app/index.html',
      githubLink: 'https://github.com/mostafaelshike/brain' // رابط الداشبورد الكود
    }
  ];
}
