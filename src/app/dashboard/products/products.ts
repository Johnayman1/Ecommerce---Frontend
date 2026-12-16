import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ProductService } from '../../core/services/product-service';
import { ICategoryGroup, IProduct } from '../../core/models/product.model';
import { Product } from './product/product';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-products',
  imports: [RouterLink,Product],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit{
  private _productService = inject(ProductService);
  private _cdr = inject(ChangeDetectorRef);
  products!: IProduct[];
  categoryGroups: ICategoryGroup[] = [];

  groupProducts(products: IProduct[]) {
    const categories = new Map<string, ICategoryGroup>();

    products.forEach((product) => {
      const category = product.subCategory.category;
      const subCategory = product.subCategory;

      if (!categories.has(category._id)) {
        categories.set(category._id, {
          id: category._id,
          name: category.name,
          subCategories: [],
        });
      }

      const categoryGroup = categories.get(category._id)!;

      let subGroup = categoryGroup.subCategories.find((sub) => sub.id === subCategory._id);

      if (!subGroup) {
        subGroup = {
          id: subCategory._id,
          name: subCategory.name,
          products: [],
        };

        categoryGroup.subCategories.push(subGroup);
      }

      subGroup.products.push(product);
    });

    this.categoryGroups = Array.from(categories.values());
  }

  ngOnInit(): void {
    this._productService.getAllProducts().subscribe({
      next: (res) => {
        this.products = res.data;
        this.groupProducts(this.products);
        this._cdr.detectChanges();
      },
      error: (err) => console.log(err),
    });
  }
}
