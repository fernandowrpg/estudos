import { HttpClientTestingModule } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { PassagensService } from './passagens.service';

describe('PassagensService', () => {
  let service: PassagensService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule]
    });
    service = TestBed.inject(PassagensService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
