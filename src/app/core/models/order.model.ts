export interface IAddress {
  label: string;
  address: string;
  defaultAddress: boolean;
}
export interface IItem {
  product: {
    _id: string;
    name: string;
    imgUrl: string;
  };
  quantity: number;
  price: number;
}

export interface IUser {
  name: string;
  phone: string;
  email: string;
}
export interface INewOrder {
  name: string;
  items: IItem[];
  phone: string;
  address: IAddress;
  total: number;
  status: string;
  createdAt: string;
}

export interface IOrder {
  _id: string;
  user: IUser;
  items: IItem[];
  phone: string;
  address: IAddress;
  total: number;
  status: string;
  createdAt: string;
}
