import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { env } from '../../../../../environment/env';
import { ProductService } from '../../../core/services/product-service';
import { ActivatedRoute } from '@angular/router';
import { IProduct } from '../../../core/models/product.model';
import { Product } from '../product/product';
import { CartService } from '../../../core/services/cart-service';

@Component({
  selector: 'app-product-details',
  imports: [],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails {
  private _productService = inject(ProductService);
  private _activeRoute = inject(ActivatedRoute);
  private _cartService = inject(CartService);
  private _cdr = inject(ChangeDetectorRef);
  myProduct!: IProduct;
  relatedProducts!: IProduct[];

  staticURL = env.staticUrl;

  ngOnInit(): void {
    this._activeRoute.paramMap.subscribe((route) => {
      const slug = route.get('slug');

      if (slug) {
        this._productService.getProductBySlug(slug).subscribe({
          next: (res) => {
            this.myProduct = res.data;
            this._cdr.detectChanges();
            console.log(this.myProduct);
          },
          error: (err) => {
            console.log(err);
          },
        });

        this._productService.getRelatedProducts(slug).subscribe({
          next: (res) => {
            this.relatedProducts = res.data;
            this._cdr.detectChanges();
          },
          error: (err) => console.log(err),
        });
      }
    });
  }

  addToCart(product: IProduct): void {
    if (this._cartService.isLoggedIn()) {
      this._cartService.addItem(product._id).subscribe({
        next: () => {
          alert('Product added to cart!');
        },
        error: (err) => {
          alert(err.error?.message || 'Could not add product to cart');
        },
      });
    } else {
      this._cartService.addGuestItem(product);
      alert('Product added to cart!');
    }
  }
}
