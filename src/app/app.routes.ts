import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { Home as HomeLayout } from './layout/home/home';
import { Products as ProductsLayout } from './layout/products/products';
import { ContactUs } from './layout/contact-us/contact-us';
import { Login } from './layout/login/login';
import { Signup } from './layout/signup/signup';
import { Faq as HomeFaq } from './layout/faq/faq';
import { TermsAndConditions as HomeTermsAndConditions } from './layout/terms-and-conditions/terms-and-conditions';
import { ProductDetails } from './layout/products/product-details/product-details';
import { Home } from './dashboard/home/home';
import { Products } from './dashboard/products/products';
import { Dashboard } from './dashboard/dashboard';
import { AddEditProduct } from './dashboard/products/add-edit-product/add-edit-product';
import { Users } from './dashboard/users/users';
import { Category } from './dashboard/category/category';
import { AddEditCategory } from './dashboard/category/add-edit-category/add-edit-category';
import { SubCategory } from './dashboard/sub-category/sub-category';
import { AddEditSubCategory } from './dashboard/sub-category/add-edit-sub-category/add-edit-sub-category';
import { Order } from './dashboard/order/order';
import { Report } from './dashboard/report/report';
import { Testimonials } from './dashboard/testimonials/testimonials';
import { Myprofile as UserProfile } from './layout/myprofile/myprofile';
import { Myprofile } from './dashboard/myprofile/myprofile';
import { authGuard } from './core/guards/auth-guard';
import { Faq } from './dashboard/faq/faq';
import { TermsAndConditions } from './dashboard/terms-and-conditions/terms-and-conditions';
import { Cart } from './layout/cart/cart';
import { Checkout } from './layout/checkout/checkout';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: HomeLayout },
      { path: 'products', component: ProductsLayout },
      { path: 'checkout', component: Checkout },
      { path: 'products/:slug', component: ProductDetails },
      { path: 'cart', component: Cart },
      { path: 'my-profile', component: UserProfile, canActivate: [authGuard] },
      { path: 'contact-us', component: ContactUs },
      { path: 'faq', component: HomeFaq },
      { path: 'terms-conditions', component: HomeTermsAndConditions },
      { path: 'login', component: Login },
      { path: 'signup', component: Signup },
    ],
  },
  {
    path: 'dashboard',
    component: Dashboard,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: Home },
      { path: 'products', component: Products },
      { path: 'products/add', component: AddEditProduct },
      { path: 'products/:slug', component: AddEditProduct },
      { path: 'categories', component: Category },
      { path: 'categories/add', component: AddEditCategory },
      { path: 'categories/:slug', component: AddEditCategory },
      { path: 'sub-categories', component: SubCategory },
      { path: 'sub-categories/add', component: AddEditSubCategory },
      { path: 'sub-categories/:slug', component: AddEditSubCategory },
      { path: 'users', component: Users },
      { path: 'orders', component: Order },
      { path: 'report', component: Report },
      { path: 'testimonials', component: Testimonials },
      { path: 'faq', component: Faq },
      { path: 'terms-conditions', component: TermsAndConditions },
      { path: 'my-profile', component: Myprofile },
      { path: 'login', component: Login },
      { path: 'signup', component: Signup },
    ],
  },
];
