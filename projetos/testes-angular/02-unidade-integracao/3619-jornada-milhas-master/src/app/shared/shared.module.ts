import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { MaterialModule } from './material.module';
import { BannerComponent } from './banner/banner.component';
import { BotaoControleComponent } from './botao-controle/botao-controle.component';
import { CardComponent } from './card/card.component';
import { CardBuscaComponent } from './card-busca/card-busca.component';
import { CardDepoimentoComponent } from './card-depoimento/card-depoimento.component';
import { ContainerComponent } from './container/container.component';
import { DropdownUfComponent } from './dropdown-uf/dropdown-uf.component';
import { FooterComponent } from './footer/footer.component';
import { FormBaseComponent } from './form-base/form-base.component';
import { CompanhiasComponent } from './form-busca/filtros-complementares/companhias/companhias.component';
import { FiltrosComplementaresComponent } from './form-busca/filtros-complementares/filtros-complementares.component';
import { LabelComponent } from './form-busca/filtros-complementares/label/label.component';
import { ParadasComponent } from './form-busca/filtros-complementares/paradas/paradas.component';
import { PrecosComponent } from './form-busca/filtros-complementares/precos/precos.component';
import { FormBuscaComponent } from './form-busca/form-busca.component';
import { HeaderComponent } from './header/header.component';
import { ModalComponent } from './modal/modal.component';
import { PassagemComponent } from './passagem/passagem.component';
import { PassagemDestaqueComponent } from './passagem-destaque/passagem-destaque.component';
import { SeletorPassageiroComponent } from './seletor-passageiro/seletor-passageiro.component';
import { RadioButtonGroupComponent } from './radio-button-group/radio-button-group.component';

const COMPONENTES = [
  BannerComponent,
  BotaoControleComponent,
  CardComponent,
  CardBuscaComponent,
  CardDepoimentoComponent,
  ContainerComponent,
  DropdownUfComponent,
  FooterComponent,
  FormBaseComponent,
  CompanhiasComponent,
  FiltrosComplementaresComponent,
  LabelComponent,
  ParadasComponent,
  PrecosComponent,
  FormBuscaComponent,
  HeaderComponent,
  ModalComponent,
  PassagemComponent,
  PassagemDestaqueComponent,
  SeletorPassageiroComponent,
  RadioButtonGroupComponent,
];

@NgModule({
  declarations: [...COMPONENTES],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MaterialModule
  ],
  exports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MaterialModule,
    ...COMPONENTES
  ]
})
export class SharedModule { }
