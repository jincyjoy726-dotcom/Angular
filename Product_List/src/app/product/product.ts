import { Component } from '@angular/core';
import { CurrencyPipe,NgClass,NgFor } from '@angular/common';

@Component({
  selector: 'app-product',
  imports: [CurrencyPipe,NgClass,NgFor],
  templateUrl: './product.html',
  styleUrl: './product.css'
})
export class Product {
   products=[
    { name : 'Laptop',price :500000,},
    {name : 'Headphone ', price :10000},
    {name : 'Mouse', price :10}

  ];

  isExpensive(price:number):boolean{
    return price>5000
  }

}
