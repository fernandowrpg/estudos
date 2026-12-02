import { NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { DepoimentosComponent } from './depoimentos.component';

@NgModule({
  declarations: [DepoimentosComponent],
  imports: [SharedModule],
  exports: [DepoimentosComponent]
})
export class DepoimentosModule { }
