import { TestBed } from '@angular/core/testing';
import { DefectApiService } from './defect-api';

describe('DefectApi', () => {
  let service: DefectApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DefectApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
