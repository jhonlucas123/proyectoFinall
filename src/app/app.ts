import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';  
import { RouterModule } from '@angular/router';  
import { HeaderComponent } from './header-component/header-component'; 


@Component({
  selector: 'app-root',
  imports: [CommonModule,  
    RouterModule,  
    HeaderComponent, 
     ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = 'ProyectoFinalA';
}
