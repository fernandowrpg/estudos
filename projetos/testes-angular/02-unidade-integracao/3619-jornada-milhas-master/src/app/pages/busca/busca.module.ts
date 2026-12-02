import { NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { BuscaComponent } from './busca.component';

@NgModule({
  declarations: [BuscaComponent],
  imports: [SharedModule],
  exports: [BuscaComponent]
})
export class BuscaModule { }
