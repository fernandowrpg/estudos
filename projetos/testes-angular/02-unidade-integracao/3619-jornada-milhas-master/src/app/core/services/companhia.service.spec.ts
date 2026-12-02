import { HttpClientTestingModule } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { CompanhiaService } from './companhia.service';

describe('CompanhiaService', () => {
  let service: CompanhiaService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule]
    });
    service = TestBed.inject(CompanhiaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
