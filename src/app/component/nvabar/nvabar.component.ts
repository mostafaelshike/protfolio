import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-nvabar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './nvabar.component.html',
  styleUrl: './nvabar.component.css'
})
export class NvabarComponent {
  isScrolled = false;
isMenuOpen = false; // متغير لحالة المنيو
  @HostListener('window:scroll', [])
  onWindowScroll() {
    // لو نزلنا أكتر من 20 بكسل، الناف بار هيفرش
    this.isScrolled = window.scrollY > 20;
  }
  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }
}