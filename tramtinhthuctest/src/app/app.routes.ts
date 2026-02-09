import { Routes } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { DataService } from '../services/data.service';

// Admin Guard
const adminGuard = () => {
  const dataService = inject(DataService);
  const router = inject(Router);
  if (dataService.currentUser()?.role !== 'ADMIN') return router.parseUrl('/admin/login');
  return true;
};

// Customer Guard
const customerGuard = () => {
  const dataService = inject(DataService);
  const router = inject(Router);
  if (!dataService.currentUser()) return router.parseUrl('/');
  return true;
};

export const routes: Routes = [
  // Public Routes
  {
    path: '',
    loadComponent: () => import('./layout/main-layout.component').then(m => m.MainLayoutComponent),
    children: [
      {
        path: '',
        loadComponent: () => import('./home/home.component').then(m => m.HomeComponent)
      }
    ]
  },
  
  // User Dashboard Routes
  {
    path: 'user',
    canActivate: [customerGuard],
    loadComponent: () => import('./user/user.layout').then(m => m.UserLayoutComponent),
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', loadComponent: () => import('./user/home/user-home.component').then(m => m.UserHomeComponent) },
      { path: 'services', loadComponent: () => import('./user/services/user-services.component').then(m => m.UserServicesComponent) },
      { path: 'products', loadComponent: () => import('./user/shop/user-shop.component').then(m => m.UserShopComponent) },
      { path: 'orders', loadComponent: () => import('./user/orders/user-orders.component').then(m => m.UserOrdersComponent) },
      { path: 'notifications', loadComponent: () => import('./user/notifications/user-notifications.component').then(m => m.UserNotificationsComponent) },
      { path: 'profile', loadComponent: () => import('./user/profile/user-profile.component').then(m => m.UserProfileComponent) }
    ]
  },
  
  // Admin Routes
  {
    path: 'admin/login',
    loadComponent: () => import('./login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'admin',
    canActivate: [adminGuard],
    loadComponent: () => import('./admin/admin.layout').then(m => m.AdminLayoutComponent),
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', loadComponent: () => import('./admin/dashboard/dashboard.component').then(m => m.DashboardComponent) },
      { path: 'products', loadComponent: () => import('./admin/products/product-list.component').then(m => m.ProductListComponent) },
      { path: 'orders', loadComponent: () => import('./admin/orders/order-list.component').then(m => m.OrderListComponent) }
    ]
  }
];