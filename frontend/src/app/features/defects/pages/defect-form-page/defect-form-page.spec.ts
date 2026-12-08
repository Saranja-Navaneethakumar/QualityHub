import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DefectFormPage } from './defect-form-page';

describe('DefectFormPage', () => {
  let component: DefectFormPage;
  let fixture: ComponentFixture<DefectFormPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DefectFormPage],
    }).compileComponents();

    fixture = TestBed.createComponent(DefectFormPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
