import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AutenticacaoInterceptor } from './core/interceptors/autenticacao.interceptor';
import { DetalheModule } from './detalhe/detalhe.module';
import { BuscaModule } from './pages/busca/busca.module';
import { CadastroModule } from './pages/cadastro/cadastro.module';
import { HomeModule } from './pages/home/home.module';
import { LoginModule } from './pages/login/login.module';
import { PerfilModule } from './pages/perfil/perfil.module';
import { SharedModule } from './shared/shared.module';
import { ReservaComponent } from './reserva/reserva.component';
import { PagamentoModule } from './pagamento/pagamento.module';

@NgModule({
  declarations: [AppComponent, ReservaComponent],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    AppRoutingModule,
    SharedModule,
    HomeModule,
    LoginModule,
    CadastroModule,
    PerfilModule,
    BuscaModule,
    DetalheModule,
    PagamentoModule
  ],
  providers: [{
    provide: HTTP_INTERCEPTORS,
    useClass: AutenticacaoInterceptor,
    multi: true
  }],
  bootstrap: [AppComponent]
})
export class AppModule { }
