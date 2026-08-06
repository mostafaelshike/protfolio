import { CommonModule } from '@angular/common';
import { Component, OnInit  } from '@angular/core';
import AOS from 'aos';
import { RouterLink } from "@angular/router";
@Component({
  selector: 'app-about',
  imports: [CommonModule, ],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent implements OnInit {

  ngOnInit(): void {
    AOS.init({
    
    duration: 1200,      // زيادة المدة لـ 1.2 ثانية تجعل الحركة أهدأ وأكثر انسيابية
    easing: 'ease-in-out-sine', // هذا المنحنى يعطي دخولاً وخروجاً ناعماً جداً للمجسمات
    once: true,          // الأنميشن يشتغل مرة واحدة بس عشان ميبقاش مزعج
          // يبدأ الأنميشن قبل ما يوصل العنصر بـ 200 بكسل لضمان النعومة
 
    });
  }

}