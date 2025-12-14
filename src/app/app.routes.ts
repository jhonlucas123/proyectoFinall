import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home-component/home-component';
import { MiLista } from './pages/mi-lista/mi-lista';
import { Buscador } from './pages/buscador/buscador';
import { Descubrir } from './pages/descubrir/descubrir';
import { Detalle } from './pages/detalle/detalle';
import { Buscadoravanzado } from './pages/buscadoravanzado/buscadoravanzado';
export const routes: Routes = [
    {   path:'',redirectTo:'home',pathMatch:'full'},
        {path: 'home', component: HomeComponent },
        {path: 'MiLista', component: MiLista },
        { path: 'buscar', component: Buscador },
        {path: 'Descubrir', component: Descubrir },
        { path: 'buscador-avanzado', component: Buscadoravanzado },
        { path: 'detalle/:id', component: Detalle }
];
