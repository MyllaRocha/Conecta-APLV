import { TestBed } from '@angular/core/testing';

import { Acessibilidade } from './acessibilidade';

describe('Acessibilidade', () => {
  let service: Acessibilidade;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Acessibilidade);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
