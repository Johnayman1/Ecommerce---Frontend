export interface IGuestCartItem {
  productId: string;
  quantity: number;
  price: number;
  name: string;
  imgUrl: string;
  slug: string;
}

export interface ICartProduct {
  _id: string;
  name: string;
  price: number;
  imgUrl: string;
  stock: number;
  isActive: boolean;
  isDeleted: boolean;
  slug: string;
}

export interface ICartItem {
  _id: string;
  product: ICartProduct;
  quantity: number;
  price: number;
}

export interface ICart {
  _id?: string;
  items: ICartItem[];
}
