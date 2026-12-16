import { isActive } from '@angular/router';

export interface ICategory {
  _id: string;
  name: string;
  slug: string;
  isActive: boolean;
}
