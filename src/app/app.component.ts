import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NvabarComponent } from "./component/nvabar/nvabar.component";
import { HomeComponent } from './component/home/home.component';
import { AboutComponent } from "./component/about/about.component";
import { MyskillsComponent } from './component/myskills/myskills.component';
import { ConnectComponent } from './component/connect/connect.component';
import { FooterComponent } from './component/footer/footer.component';
import { WorksComponent } from './component/works/works.component';
import { connect } from 'rxjs';
@Component({
  selector: 'app-root',
  imports: [NvabarComponent, RouterOutlet, HomeComponent, AboutComponent,MyskillsComponent,ConnectComponent,FooterComponent,WorksComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'frontend';
}
