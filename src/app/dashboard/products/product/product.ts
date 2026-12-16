import { Component, inject, Input } from '@angular/core';
import { IProduct } from '../../../core/models/product.model';
import { env } from '../../../../../environment/env';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../../core/services/product-service';

@Component({
  selector: 'app-product',
  imports: [RouterLink],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  @Input() myProduct!: IProduct;
  staticURL = env.staticUrl;
  _productService = inject(ProductService)

  deleteProduct(id: string) {
    this._productService.deleteProduct(id).subscribe({
      next: (res) => {
        console.log('Product deleted successfully', res);
      },
      error: (err) => {
        console.log('Error deleting product:', err);
      },
    });
  }
}
