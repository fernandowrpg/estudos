import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { RouterTestingModule } from '@angular/router/testing';

import { PassagemComponent } from './passagem.component';
import { SharedModule } from 'src/app/shared/shared.module';

describe('PassagemComponent', () => {
  let component: PassagemComponent;
  let fixture: ComponentFixture<PassagemComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        SharedModule,
        HttpClientTestingModule,
        NoopAnimationsModule,
        RouterTestingModule
      ]
    });
    fixture = TestBed.createComponent(PassagemComponent);
    component = fixture.componentInstance;
    component.passagem = {
      tipo: 'Executiva',
      precoIda: 100,
      precoVolta: 100,
      taxaEmbarque: 10,
      conexoes: 0,
      tempoVoo: 2,
      origem: { id: 1, nome: 'Acre', sigla: 'AC' },
      destino: { id: 2, nome: 'Bahia', sigla: 'BA' },
      companhia: { id: '1', nome: 'Companhia' },
      dataIda: new Date(),
      dataVolta: new Date(),
      total: 210,
      orcamento: []
    };
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
