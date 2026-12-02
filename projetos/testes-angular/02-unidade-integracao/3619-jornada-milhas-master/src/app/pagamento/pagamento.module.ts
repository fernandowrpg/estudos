import { NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { PagamentoComponent } from './pagamento.component';

@NgModule({
  declarations: [PagamentoComponent],
  imports: [SharedModule],
  exports: [PagamentoComponent]
})
export class PagamentoModule { }
