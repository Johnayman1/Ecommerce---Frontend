import { Component, Input } from '@angular/core';
import { IProduct } from '../../../core/models/product.model';
import { env } from '../../../../../environment/env';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product',
  imports: [RouterLink],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  @Input() myProduct!: IProduct;
  staticURL = env.staticUrl;
}
