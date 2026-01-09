import { Injectable } from '@angular/core';
import {ProductType} from "../types/product.type";

@Injectable()
export class ProductsService {

  constructor() { }

  public getProducts(): ProductType[] {
    //ajax
    return [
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
  }
}
