import {Component, LOCALE_ID, OnInit} from '@angular/core';
import {AdvantageType} from "./types/advantage.type";
import {ProductType} from "./types/product.type";
import {formValuesType} from "./types/form-values.type";
import {ProductsService} from "./services/products.service";
import {CartService} from "./services/cart.service";
import { registerLocaleData } from '@angular/common';
import localeRu from '@angular/common/locales/ru';
registerLocaleData(localeRu);

@Component({
  selector: 'app-component',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  providers: [{ provide: LOCALE_ID, useValue: 'ru-RU' }]
})
export class AppComponent implements OnInit {
  public showPresent: boolean = true;
  public phoneNumber: number = 375293689868;
  public instagramLink: string = 'https://www.instagram.com/';

  public advantages: AdvantageType[] = [
    {
      heading: 'Лучшие продукты',
      description: 'Мы честно готовим макаруны только из натуральных и качественных продуктов. Мы не используем консерванты, ароматизаторы и красители.'
    },
    {
      heading: 'Много вкусов',
      description: 'Наша задача – предоставить вам широкое разнообразие вкусов. Вы удивитесь, но у нас более 70 вкусов пироженок.'
    },
    {
      heading: 'Бисквитное тесто',
      description: 'Все пирожные готовятся на бисквитном тесте с качественным сливочным маслом 82,5%. В составе нет маргарина и дрожжей!'
    },
    {
      heading: 'Честный продукт',
      description: 'Вкус, качество и безопасность наших пирогов подтверждена декларацией о соответствии, которую мы получили 22.06.2016 г.'
    }
  ];

  public products: ProductType[] = [];

  constructor(private productsService: ProductsService, public cartService: CartService) { }

  ngOnInit() {
    this.products = this.productsService.getProducts();
  }

  public scrollTo(target: HTMLElement): void {
    target.scrollIntoView({behavior: 'smooth'});
  }

  public FormValues: formValuesType = {
    title: '',
    name: '',
    phone: ''
  }

  public placeOrder(product: ProductType, target: HTMLElement): void {
    this.cartService.count++;
    this.scrollTo(target);
    this.FormValues.title = product.title.toUpperCase();
    alert(`${product.title} добавлен в корзину!`)
  }
}
