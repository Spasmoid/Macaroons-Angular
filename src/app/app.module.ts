import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import {FormsModule} from "@angular/forms";
import {ProductsService} from "./services/products.service";
import { ProductComponent } from './components/product/product.component';
import { AdvantageComponent } from './components/advantage/advantage.component';
import { ButtonDirective } from './directives/button.directive';
import { LimitTextPipe } from './pipes/limit-text.pipe';
import { PhoneFormattingPipe } from './pipes/phone-formatting.pipe';

@NgModule({
  declarations: [
    AppComponent,
    ProductComponent,
    AdvantageComponent,
    ButtonDirective,
    LimitTextPipe,
    PhoneFormattingPipe
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [ProductsService],
  bootstrap: [AppComponent]
})
export class AppModule { }
