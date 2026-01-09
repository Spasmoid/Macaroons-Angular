import {Component, Input, Output, EventEmitter, LOCALE_ID} from '@angular/core';
import {ProductType} from "../../types/product.type";
import {CartService} from "../../services/cart.service";
import { registerLocaleData } from '@angular/common';
import localeRu from '@angular/common/locales/ru';
registerLocaleData(localeRu);

@Component({
  selector: 'product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss'],
  providers: [{ provide: LOCALE_ID, useValue: 'ru-RU' }]
})
export class ProductComponent {

  @Input() product: ProductType = {} as ProductType;
  @Output() addToCartEvent: EventEmitter<ProductType> = new EventEmitter<ProductType>();

  constructor(private cartService: CartService) { }

  addProductToCart(): void {
    this.cartService.sum += this.product.price;
    this.addToCartEvent.emit(this.product);
  }
}
