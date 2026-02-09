import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { DataService } from '../../../services/data.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-notifications',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6">
      <h2 class="text-2xl font-bold text-gray-800">Thông Báo</h2>

      <div class="space-y-4">
        @for (notif of notifications(); track notif.id) {
          <div class="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-4 transition-all hover:bg-blue-50/30" [class.border-l-4]="!notif.isRead" [class.border-l-primary]="!notif.isRead">
            <div class="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
               [class.bg-blue-100]="notif.type === 'ORDER'" [class.text-blue-600]="notif.type === 'ORDER'"
               [class.bg-yellow-100]="notif.type === 'PROMOTION'" [class.text-yellow-600]="notif.type === 'PROMOTION'"
               [class.bg-gray-100]="notif.type === 'SYSTEM'" [class.text-gray-600]="notif.type === 'SYSTEM'">
               
               @if (notif.type === 'ORDER') {
                 <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
               }
               @if (notif.type === 'PROMOTION') {
                 <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"></path></svg>
               }
               @if (notif.type === 'SYSTEM') {
                 <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
               }
            </div>
            <div>
              <h3 class="font-bold text-gray-800 text-sm">{{ notif.title }}</h3>
              <p class="text-gray-600 text-sm mt-1">{{ notif.message }}</p>
              <div class="text-xs text-gray-400 mt-2">{{ notif.date }}</div>
            </div>
          </div>
        }
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UserNotificationsComponent {
  dataService = inject(DataService);
  notifications = this.dataService.notifications;
}