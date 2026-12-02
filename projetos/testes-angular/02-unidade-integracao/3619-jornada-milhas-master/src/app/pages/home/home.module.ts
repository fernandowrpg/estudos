import { NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { HomeComponent } from './home.component';
import { PromocoesComponent } from './promocoes/promocoes.component';
import { DepoimentosModule } from './depoimentos/depoimentos.module';

@NgModule({
  declarations: [HomeComponent, PromocoesComponent],
  imports: [SharedModule, DepoimentosModule],
  exports: [HomeComponent]
})
export class HomeModule { }
