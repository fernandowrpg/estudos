import { NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { PerfilComponent } from './perfil.component';

@NgModule({
  declarations: [PerfilComponent],
  imports: [SharedModule],
  exports: [PerfilComponent]
})
export class PerfilModule { }
