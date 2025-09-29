import { TestBed } from '@angular/core/testing';

import { Employee } from './employee';

describe('Employee', () => {
  let service: Employee;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Employees);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
