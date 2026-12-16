import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SubCategoryService } from '../../../core/services/sub-category-service';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-add-edit-sub-category',
  imports: [FormsModule],
  templateUrl: './add-edit-sub-category.html',
  styleUrl: './add-edit-sub-category.css',
})
export class AddEditSubCategory implements OnInit{
  private _route = inject(ActivatedRoute);
  private _router = inject(Router);
  private _subCategoryService = inject(SubCategoryService);
  private cdr = inject(ChangeDetectorRef);

  slug: string | null = null;
  id: string = '';
  isEditMode = false;

  subCategory = {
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

    this._subCategoryService.getCategoryBySlug(this.slug).subscribe({
      next: (res) => {
        const data = res.data;
        this.id = data._id;
        this.subCategory = {
          name: data.name,
          isActive: data.isActive,
        };

        this.cdr.detectChanges();
      },
      error: (err) => console.log(err),
    });
  }

  submitSubCategory(form: NgForm): void {
    if (form.invalid) return;

    const categoryData = {
      name: this.subCategory.name,
      isActive: this.subCategory.isActive,
    };

    if (this.isEditMode && this.slug) {
      this._subCategoryService.updateSubCategory(this.id, categoryData).subscribe({
        next: () => {
          alert('Sub Category updated successfully');
          this._router.navigate(['/dashboard/categories']);
        },
        error: (err) => console.log(err),
      });
    } else {
      this._subCategoryService.addSubCategory(categoryData).subscribe({
        next: () => {
          alert('Category added successfully');
          this._router.navigate(['/dashboard/categories']);
        },
        error: (err) => console.log(err),
      });
    }
  }
}
