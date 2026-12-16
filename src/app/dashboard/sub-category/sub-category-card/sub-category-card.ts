import { Component, inject, Input } from '@angular/core';
import { ISubCategory } from '../../../core/models/sub-category';
import { env } from '../../../../../environment/env';
import { SubCategoryService } from '../../../core/services/sub-category-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-sub-category-card',
  imports: [RouterLink],
  templateUrl: './sub-category-card.html',
  styleUrl: './sub-category-card.css',
})
export class SubCategoryCard {
  @Input() subCategory!: ISubCategory;
  staticURL = env.staticUrl;
  _categoryService = inject(SubCategoryService);

  deleteSubCategory(id: string) {
    this._categoryService.deleteSubCategory(id).subscribe({
      next: (res) => {
        console.log('Sub Category deleted successfully', res);
      },
      error: (err) => {
        console.log('Error deleting category : ', err);
      },
    });
  }
}
