import { ICategory } from "./category.model";

export interface ISubCategory {
  _id: string;
  name: string;
  slug: string;
  category: ICategory; 
  isActive : boolean
}