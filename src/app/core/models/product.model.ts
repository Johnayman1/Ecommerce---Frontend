import { ISubCategory } from "./sub-category";

export interface IProduct {
  _id: string;
  name: string;
  subCategory: ISubCategory;
  description: string;
  price: number;
  imgUrl: string;
  stock : number;
  slug: string;
  isActive : boolean
}

export interface ISubCategoryGroup {
  id: string;
  name: string;
  products: IProduct[];
}

export interface ICategoryGroup {
  id: string;
  name: string;
  subCategories: ISubCategoryGroup[];
}

export interface IProductRes {
  message: string;
  data: IProduct;
}

export interface IProductsRes {
  message: string;
  data: IProduct[];
}
