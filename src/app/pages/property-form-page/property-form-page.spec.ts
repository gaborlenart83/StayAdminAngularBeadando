import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PropertyFormPage } from './property-form-page';

describe('PropertyFormPage', () => {
  let component: PropertyFormPage;
  let fixture: ComponentFixture<PropertyFormPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PropertyFormPage],
    }).compileComponents();

    fixture = TestBed.createComponent(PropertyFormPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
