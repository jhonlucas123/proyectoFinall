import { Component } from '@angular/core';
import { RouterLink,Router} from "@angular/router";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header-component',
  imports: [RouterLink, CommonModule],
  templateUrl: './header-component.html',
  styleUrl: './header-component.css',
})
export class HeaderComponent {
  private searchTimeout: any;

  constructor(private router: Router) {}

  //  ejecuta cada vez que escribes 
  onSearchChange(query: string) {
    
    if (this.searchTimeout) clearTimeout(this.searchTimeout);

    if (!query || query.trim().length === 0) {
  return; 
}

    
    this.searchTimeout = setTimeout(() => {
      this.router.navigate(['/buscar'], { 
        queryParams: { q: query },
        queryParamsHandling: 'merge' 
      });
    }, 100);
  }

  
  buscarInput(query: string) {
    if (this.searchTimeout) clearTimeout(this.searchTimeout);
    
    if (query && query.trim().length > 0) {
      this.router.navigate(['/buscar'], { queryParams: { q: query } });
    } else {
      
      this.router.navigate(['/home']);
    }
  }
}
