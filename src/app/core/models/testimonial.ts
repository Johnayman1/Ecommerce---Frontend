export interface ITestimonial {
  _id: string;
  user: {
    _id: string;
    name: string;
    email?: string;
  };
  message: string;
  rate: number;
  isApproved: boolean;
  createdAt: string;
}