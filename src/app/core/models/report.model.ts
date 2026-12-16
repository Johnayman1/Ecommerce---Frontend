export interface IOverallSales {
  totalSalesAmount: number;
  totalUnits: number;
  numberOfPurchases: number;
}

export interface ITopProduct {
  _id: string;
  name: string;
  revenue: number;
  quantitySold: number;
}

export interface ITopUser {
  _id: string;
  name: string;
  email: string;
  totalSpent: number;
  totalPurchases: number;
  quantitySold: number;
}

export interface IMonthlySale {
  _id: {
    year: number;
    month: number;
  };
  totalRevenue: number;
  totalQuantity: number;
  totalPurchases: number;
}

export interface ISalesReport {
  overallSales: IOverallSales[];
  topProducts: ITopProduct[];
  topUsers: ITopUser[];
  monthlySales: IMonthlySale[];
}