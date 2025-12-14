import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Buscadoravanzado } from './buscadoravanzado';

describe('Buscadoravanzado', () => {
  let component: Buscadoravanzado;
  let fixture: ComponentFixture<Buscadoravanzado>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Buscadoravanzado]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Buscadoravanzado);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
