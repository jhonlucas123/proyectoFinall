import { Component } from '@angular/core';
import { Destacados } from '../destacados/destacados';
import { Router } from '@angular/router';
import { Proximamente } from '../proximamente/proximamente';
import { HttpClientModule } from '@angular/common/http'
import { Recomendados } from '../recomendados/recomendados';


@Component({
  selector: 'app-home-component',
  imports: [Destacados,HttpClientModule,Proximamente,Recomendados],
  templateUrl: './home-component.html',
  styleUrl: './home-component.css',
})
export class HomeComponent {

}
