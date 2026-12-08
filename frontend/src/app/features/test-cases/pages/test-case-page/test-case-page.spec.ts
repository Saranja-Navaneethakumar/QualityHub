import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TestCasePage } from './test-case-page';

describe('TestCasePage', () => {
  let component: TestCasePage;
  let fixture: ComponentFixture<TestCasePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestCasePage],
    }).compileComponents();

    fixture = TestBed.createComponent(TestCasePage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
