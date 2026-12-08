import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DefectTable } from './defect-table';

describe('DefectTable', () => {
  let component: DefectTable;
  let fixture: ComponentFixture<DefectTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DefectTable],
    }).compileComponents();

    fixture = TestBed.createComponent(DefectTable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
