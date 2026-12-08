import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DefectFilter } from './defect-filter';

describe('DefectFilter', () => {
  let component: DefectFilter;
  let fixture: ComponentFixture<DefectFilter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DefectFilter],
    }).compileComponents();

    fixture = TestBed.createComponent(DefectFilter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
