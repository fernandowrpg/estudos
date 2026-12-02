import { NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { CadastroComponent } from './cadastro.component';

@NgModule({
  declarations: [CadastroComponent],
  imports: [SharedModule],
  exports: [CadastroComponent]
})
export class CadastroModule { }
