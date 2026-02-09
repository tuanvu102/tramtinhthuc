import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="flex h-screen bg-background">
      <!-- Sidebar -->
      <aside class="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col fixed h-full z-10">
        <div class="p-6 border-b border-gray-100">
          <h1 class="text-xl font-bold text-primary">ADMIN PANEL</h1>
          <p class="text-xs text-gray-500 mt-1">Trạm Tỉnh Thức & Booking</p>
        </div>

        <nav class="flex-1 p-4 space-y-2">
          <a routerLink="/admin/dashboard" routerLinkActive="bg-blue-50 text-primary" class="flex items-center gap-3 px-4 py-3 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg>
            Dashboard
          </a>
          
          <a routerLink="/admin/products" routerLinkActive="bg-blue-50 text-primary" class="flex items-center gap-3 px-4 py-3 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path></svg>
            Sản phẩm
          </a>

          <a routerLink="/admin/orders" routerLinkActive="bg-blue-50 text-primary" class="flex items-center gap-3 px-4 py-3 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
            Đơn hàng
          </a>
        </nav>

        <div class="p-4 border-t border-gray-100">
          <button (click)="logout()" class="flex items-center gap-3 px-4 py-3 w-full text-red-500 hover:bg-red-50 rounded-lg transition-colors">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
            Đăng xuất
          </button>
        </div>
      </aside>

      <!-- Main Content -->
      <main class="flex-1 md:ml-64 flex flex-col h-screen overflow-hidden">
        <!-- Header -->
        <header class="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shadow-sm">
          <div class="md:hidden font-bold text-primary">ADMIN</div>
          <div class="flex items-center gap-4 ml-auto">
            <div class="text-right">
              <div class="text-sm font-medium text-gray-900">{{ user()?.name }}</div>
              <div class="text-xs text-gray-500">{{ user()?.role }}</div>
            </div>
            <div class="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold">
              {{ user()?.name?.charAt(0) }}
            </div>
          </div>
        </header>

        <!-- Content Scrollable Area -->
        <div class="flex-1 overflow-auto p-8 bg-background">
          <router-outlet></router-outlet>
        </div>
      </main>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AdminLayoutComponent {
  private dataService = inject(DataService);
  private router = inject(Router);
  
  user = this.dataService.currentUser;

  logout() {
    this.dataService.logout();
    this.router.navigate(['/login']);
  }
}