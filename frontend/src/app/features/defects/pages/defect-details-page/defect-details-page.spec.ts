import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DefectDetailsPage } from './defect-details-page';

describe('DefectDetailsPage', () => {
  let component: DefectDetailsPage;
  let fixture: ComponentFixture<DefectDetailsPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DefectDetailsPage],
    }).compileComponents();

    fixture = TestBed.createComponent(DefectDetailsPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
