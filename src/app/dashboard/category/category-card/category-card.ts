import { Component, inject, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ICategory } from '../../../core/models/category.model';
import { env } from '../../../../../environment/env';
import { CategoryService } from '../../../core/services/category-service';

@Component({
  selector: 'app-category-card',
  imports: [RouterLink],
  templateUrl: './category-card.html',
  styleUrl: './category-card.css',
})
export class CategoryCard {
  @Input() category!: ICategory;
  staticURL = env.staticUrl;
  _categoryService = inject(CategoryService);

  deleteCategory(id: string) {
    this._categoryService.deleteCategory(id).subscribe({
      next: (res) => {
        console.log('Category deleted successfully', res);
      },
      error: (err) => {
        console.log('Error deleting category : ', err);
      },
    });
  }
}
