import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CategoryService } from '../../../core/services/category-service';

@Component({
  selector: 'app-add-edit-category',
  imports: [FormsModule],
  templateUrl: './add-edit-category.html',
  styleUrl: './add-edit-category.css',
})
export class AddEditCategory implements OnInit {
  private _route = inject(ActivatedRoute);
  private _router = inject(Router);
  private _categoryService = inject(CategoryService);
  private cdr = inject(ChangeDetectorRef);

  slug: string | null = null;
  id: string = '';
  isEditMode = false;

  category = {
    name: '',
    isActive: true,
  };

  ngOnInit(): void {
    this.slug = this._route.snapshot.paramMap.get('slug');
    this.isEditMode = !!this.slug;

    if (this.isEditMode) {
      this.getProductBySlug();
    }
  }

  getProductBySlug(): void {
    if (!this.slug) return;

    this._categoryService.getCategoryBySlug(this.slug).subscribe({
      next: (res) => {
        const data = res.data;
        this.id = data._id;
        this.category = {
          name: data.name,
          isActive: data.isActive,
        };

        this.cdr.detectChanges();
      },
      error: (err) => console.log(err),
    });
  }

  submitCategory(form: NgForm): void {
    if (form.invalid) return;

    const categoryData = {
      name: this.category.name,
      isActive: this.category.isActive,
    };

    if (this.isEditMode && this.slug) {
      this._categoryService.updateCategory(this.id, categoryData).subscribe({
        next: () => {
          alert('Category updated successfully');
          this._router.navigate(['/dashboard/categories']);
        },
        error: (err) => console.log(err),
      });
    } else {
      this._categoryService.addCategory(categoryData).subscribe({
        next: () => {
          alert('Category added successfully');
          this._router.navigate(['/dashboard/categories']);
        },
        error: (err) => console.log(err),
      });
    }
  }
}
