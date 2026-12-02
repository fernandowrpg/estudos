import { NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { DetalheComponent } from './detalhe.component';
import { DepoimentosModule } from '../pages/home/depoimentos/depoimentos.module';

@NgModule({
  declarations: [DetalheComponent],
  imports: [SharedModule, DepoimentosModule],
  exports: [DetalheComponent]
})
export class DetalheModule { }
