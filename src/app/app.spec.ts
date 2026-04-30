import { TestBed } from '@angular/core/testing';
// 1. Corregimos el import para traer AppComponent
import { AppComponent } from './app';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // 2. Usamos AppComponent en los imports
      imports: [AppComponent],
    }).compileComponents();
  });

  it('should create the app', () => {
    // 3. Creamos el componente usando la clase correcta
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', async () => {
    // 4. Actualizamos aquí también
    const fixture = TestBed.createComponent(AppComponent);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    
    // NOTA: Cambié el texto esperado aquí para que coincida con tu app.html real
    expect(compiled.querySelector('h1')?.textContent).toContain('Mi Primera Aplicación en Angular');
  });
});