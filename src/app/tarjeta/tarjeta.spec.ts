import { ComponentFixture, TestBed } from '@angular/core/testing';

// 1. Corregimos el nombre de la clase y el archivo de origen
import { TarjetaComponent } from './tarjeta';

// 2. Actualizamos todas las referencias de 'Tarjeta' a 'TarjetaComponent'
describe('TarjetaComponent', () => {
  let component: TarjetaComponent;
  let fixture: ComponentFixture<TarjetaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarjetaComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TarjetaComponent);
    component = fixture.componentInstance;
    // await fixture.whenStable(); // (Esto suele ser opcional en pruebas básicas, pero puedes dejarlo si lo necesitas)
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});