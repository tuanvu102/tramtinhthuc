import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-login',
  standalone: true,
  template: `
    <div class="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div class="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <div class="text-center mb-8">
          <h1 class="text-3xl font-bold text-primary mb-2">Trạm Tỉnh Thức</h1>
          <p class="text-gray-500">Đăng nhập vào hệ thống quản trị</p>
        </div>

        <div class="space-y-4">
          <button 
            (click)="loginAsAdmin()"
            class="w-full bg-primary hover:bg-opacity-90 text-white font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <span>Đăng nhập Admin</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>
          </button>
          
          <div class="text-center text-sm text-gray-400 mt-4">
            (Demo: Click nút trên để vào Dashboard)
          </div>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginComponent {
  private dataService = inject(DataService);
  private router = inject(Router);

  loginAsAdmin() {
    this.dataService.loginAdmin();
    this.router.navigate(['/admin/dashboard']);
  }
}