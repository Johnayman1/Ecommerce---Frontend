export interface IAddress {
  label: string;
  address: string;
  defaultAddress: boolean;
}
export interface INewUser {
  name: string;
  email: string;
  phone: string;
  address?: IAddress;
  password: string;
}

export interface IUser {
  _id: string;
  name: string;
  email: string;
  phone: string;
  address?: IAddress;
  password: string;
  role: string;
  createdAt: string;
}
