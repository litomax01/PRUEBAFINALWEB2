import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NuevoLibroPageComponent } from './nuevo-libro-page.component';

describe('NuevoLibroPageComponent', () => {
  let component: NuevoLibroPageComponent;
  let fixture: ComponentFixture<NuevoLibroPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NuevoLibroPageComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(NuevoLibroPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
