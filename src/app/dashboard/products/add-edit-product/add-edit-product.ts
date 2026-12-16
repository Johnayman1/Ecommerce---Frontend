import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../../core/services/product-service';
import { ICategory } from '../../../core/models/category.model';
import { ISubCategory } from '../../../core/models/sub-category';
import { CategoryService } from '../../../core/services/category-service';
import { SubCategoryService } from '../../../core/services/sub-category-service';

@Component({
  selector: 'app-add-edit-product',
  imports: [FormsModule],
  templateUrl: './add-edit-product.html',
  styleUrl: './add-edit-product.css',
})
export class AddEditProduct implements OnInit {
  private _route = inject(ActivatedRoute);
  private _router = inject(Router);
  private _productService = inject(ProductService);
  private _categoryService = inject(CategoryService);
  private _subCategoryService = inject(SubCategoryService);
  private cdr = inject(ChangeDetectorRef);

  slug: string | null = null;
  id: string = '';
  isEditMode = false;

  selectedImage: File | null = null;
  imagePreview: string | null = null;

  categories: ICategory[] = [];
  subCategories: ISubCategory[] = [];
  filteredSubCategories: ISubCategory[] = [];

  selectedCategory = '';

  product = {
    name: '',
    description: '',
    price: 0,
    stock: 0,
    subCategory: '',
    isActive: true,
  };

  ngOnInit(): void {
    this.slug = this._route.snapshot.paramMap.get('slug');
    this.isEditMode = !!this.slug;

    if (this.isEditMode) {
      this.getProductBySlug();
    }

    this.getCategories();
    this.getSubCategories();
  }

  getCategories(): void {
    this._categoryService.getAllCategories().subscribe({
      next: (res) => {
        this.categories = res.data;
      },
      error: (err) => console.log(err),
    });
  }

  getSubCategories(): void {
    this._subCategoryService.getAllSubCategories().subscribe({
      next: (res) => {
        this.subCategories = res.data;

        if (this.isEditMode) {
          this.filterSubCategories();
        }
      },
      error: (err) => console.log(err),
    });
  }

  getProductBySlug(): void {
    if (!this.slug) return;

    this._productService.getProductBySlug(this.slug).subscribe({
      next: (res) => {
        const data = res.data;
        this.id = data._id;
        this.selectedCategory = data.subCategory.category._id;
        this.filterSubCategories();

        this.product = {
          name: data.name,
          description: data.description,
          price: data.price,
          stock: data.stock,
          subCategory: data.subCategory.name,
          isActive: data.isActive,
        };

        this.imagePreview = data.imgUrl ? this.staticURL + data.imgUrl : null;
        this.cdr.detectChanges();
      },
      error: (err) => console.log(err),
    });
  }

  onCategoryChange(): void {
    this.product.subCategory = '';
    this.filterSubCategories();
  }

  filterSubCategories(): void {
    this.filteredSubCategories = this.subCategories.filter(
      (sub) => sub.category._id === this.selectedCategory,
    );
  }

  onImageSelected(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (!input.files || input.files.length === 0) return;

    this.selectedImage = input.files[0];

    const reader = new FileReader();

    reader.onload = () => {
      this.imagePreview = reader.result as string;
    };

    reader.readAsDataURL(this.selectedImage);
  }

  submitProduct(form: NgForm): void {
    if (form.invalid) return;

    const formData = new FormData();

    formData.append('name', this.product.name);
    formData.append('description', this.product.description);
    formData.append('price', this.product.price.toString());
    formData.append('stock', this.product.stock.toString());
    formData.append('subCategory', this.product.subCategory);
    formData.append('isActive', this.product.isActive.toString());
    if (this.selectedImage) {
      formData.append('img', this.selectedImage);
    }

    if (this.isEditMode && this.slug) {
      this._productService.updateProduct(this.id, formData).subscribe({
        next: () => {
          alert('Product updated successfully');
          this._router.navigate(['/dashboard/products']);
        },
        error: (err) => console.log(err),
      });
    } else {
      this._productService.addProduct(formData).subscribe({
        next: () => {
          alert('Product added successfully');
          this._router.navigate(['/dashboard/products']);
        },
        error: (err) => console.log(err),
      });
    }
  }

  staticURL = 'http://localhost:3000/files/';
}
