import { Component } from '@angular/core';
import {AdvantageType} from "./types/advantage.type";
import {ProductType} from "./types/product.type";
import {formValuesType} from "./types/form-values.type";

@Component({
  selector: 'app-component',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  public showPresent: boolean = true;
  public phoneNumber: string = '+375 (29) 368-98-68';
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

  public products: ProductType[] = [
    {
      title: 'Макарун с малиной',
      image: 'product-1.png',
      quantity: 1,
      price: 1.70
    },
    {
      title: 'Макарун с манго',
      image: 'product-2.png',
      quantity: 1,
      price: 1.70
    },
    {
      title: 'Пирог с ванилью',
      image: 'product-3.png',
      quantity: 1,
      price: 1.70
    },
    {
      title: 'Пирог с фисташками',
      image: 'product-4.png',
      quantity: 1,
      price: 1.70
    },
  ];

  public scrollTo(target: HTMLElement): void {
    target.scrollIntoView({behavior: 'smooth'});
  }

  public FormValues: formValuesType = {
    title: '',
    name: '',
    phone: ''
  }

  public placeOrder(product: ProductType, target: HTMLElement): void {
    this.scrollTo(target);
    this.FormValues.title = product.title.toUpperCase();
  }
}
