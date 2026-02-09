import { Injectable, signal, computed, effect } from '@angular/core';

// --- Interfaces ---
export interface Product {
  id: string;
  name: string;
  description?: string;
  price: number;
  salePrice?: number; // Giá sau giảm
  stock: number;
  image: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  price: number;
  specialistName: string;
  description: string;
  image: string;
  duration: number; // minutes
}

export interface Order {
  id: string;
  code: string;
  type: 'PRODUCT' | 'SERVICE';
  customerName: string;
  recipientPhone?: string; // New: Phone for shipping verification
  deliveryRate?: number; // New: Success rate simulation (e.g., 98%)
  total: number;
  
  // Status logic
  status: 'PENDING_PAYMENT' | 'PAID' | 'WAITING_APPROVAL' | 'APPROVED' | 'CONFIRMED' | 'PREPARING' | 'SHIPPING' | 'COMPLETED' | 'CANCELLED';
  
  paymentMethod?: 'SEAPAY' | 'MMO' | 'QR';
  paymentContent?: string; // e.g. TTO_USER_123
  date: string;
  items?: any[];
  shippingAddress?: string;
  shippingLogs?: { time: string, status: string, detail: string }[];
  
  // Service Specific
  contactPlatform?: 'ZALO' | 'FACEBOOK' | 'INSTAGRAM'; // New
  contactHandle?: string; // New
  meetingLink?: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'ORDER' | 'SYSTEM' | 'PROMOTION' | 'BLOG';
  date: string;
  isRead: boolean;
}

export interface User {
  username: string;
  email?: string;
  password?: string;
  role: 'ADMIN' | 'CUSTOMER';
  name: string;
  avatar?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  image: string;
  date: string;
  tags: string[];
}

export interface Feedback {
  id: string;
  customerName: string;
  content: string;
  avatar: string;
}

export interface Transaction {
  customerName: string;
  action: string;
  time: string;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  // --- Auth State ---
  currentUser = signal<User | null>(this.loadSessionFromStorage());
  private usersDb = signal<User[]>(this.loadUsersDbFromStorage());

  constructor() {
    effect(() => {
      const user = this.currentUser();
      if (user) localStorage.setItem('app_session', JSON.stringify(user));
      else localStorage.removeItem('app_session');
    });

    effect(() => {
      const db = this.usersDb();
      localStorage.setItem('app_users_db', JSON.stringify(db));
    });
  }

  // --- Storage Helpers ---
  private loadSessionFromStorage(): User | null {
    try {
      const stored = localStorage.getItem('app_session');
      return stored ? JSON.parse(stored) : null;
    } catch { return null; }
  }

  private loadUsersDbFromStorage(): User[] {
    try {
      const stored = localStorage.getItem('app_users_db');
      if (stored) return JSON.parse(stored);
    } catch {}
    return [
      { username: 'admin', password: '123', role: 'ADMIN', name: 'Admin Master', avatar: 'https://ui-avatars.com/api/?name=Admin' },
      { username: 'khachhang', password: '123', email: 'khach@gmail.com', role: 'CUSTOMER', name: 'Nguyễn Văn Khách', avatar: 'https://ui-avatars.com/api/?name=Khach' }
    ];
  }

  // --- Auth Actions ---
  login(username: string, pass: string): { success: boolean, user?: User, message?: string } {
    if (!username || !pass) return { success: false, message: 'Vui lòng nhập đầy đủ thông tin' };
    const foundUser = this.usersDb().find(u => 
      (u.username === username || u.email === username) && u.password === pass
    );
    if (foundUser) {
      this.currentUser.set(foundUser);
      return { success: true, user: foundUser };
    }
    return { success: false, message: 'Sai tên đăng nhập hoặc mật khẩu' };
  }

  loginAdmin() {
    const admin = this.usersDb().find(u => u.role === 'ADMIN');
    if (admin) this.currentUser.set(admin);
  }

  register(data: {username: string, email: string, pass: string}): { success: boolean, message: string } {
    const currentDb = this.usersDb();
    if (currentDb.some(u => u.username === data.username)) return { success: false, message: 'Tên đăng nhập đã tồn tại.' };
    const emailCount = currentDb.filter(u => u.email === data.email).length;
    if (emailCount >= 2) return { success: false, message: 'Email/SĐT này đã đăng ký quá số lượng tài khoản cho phép (Tối đa 2).' };

    const newUser: User = {
      username: data.username,
      email: data.email,
      password: data.pass,
      role: 'CUSTOMER',
      name: data.username,
      avatar: `https://ui-avatars.com/api/?name=${data.username}`
    };
    this.usersDb.update(users => [...users, newUser]);
    return { success: true, message: 'Đăng ký thành công!' };
  }

  resetPassword(email: string): boolean { return true; }
  logout() { this.currentUser.set(null); }

  // --- Data ---
  products = signal<Product[]>([
    { id: '1', name: 'Nến Thơm Tinh Dầu', description: 'Giúp thư giãn sâu, giảm stress.', price: 250000, salePrice: 199000, stock: 15, image: 'https://picsum.photos/400/400?random=1' },
    { id: '2', name: 'Sách: Hành Trình Tỉnh Thức', description: 'Cuốn sách gối đầu giường.', price: 180000, stock: 50, image: 'https://picsum.photos/400/400?random=2' },
    { id: '3', name: 'Trà Thảo Mộc Organic', description: 'Thanh lọc cơ thể.', price: 120000, stock: 0, image: 'https://picsum.photos/400/400?random=3' },
    { id: '4', name: 'Bộ Bài Tarot Cơ Bản', description: 'Dành cho người mới bắt đầu.', price: 450000, salePrice: 420000, stock: 5, image: 'https://picsum.photos/400/400?random=4' },
    { id: '5', name: 'Tinh Dầu Oải Hương', description: 'Nguyên chất 100%.', price: 90000, stock: 22, image: 'https://picsum.photos/400/400?random=5' },
  ]);

  services = signal<ServiceItem[]>([
    { id: 's1', name: 'Gói Chữa Lành Chuyên Sâu', price: 350000, specialistName: 'Master Tuệ Tâm', duration: 60, description: 'Tư vấn 1:1 trong 60 phút giúp gỡ rối tơ lòng.', image: 'https://picsum.photos/400/300?random=10' },
    { id: 's2', name: 'Giải Mã Bản Đồ Sao', price: 500000, specialistName: 'Astrologist Luna', duration: 90, description: 'Luận giải chi tiết bản đồ sao cá nhân.', image: 'https://picsum.photos/400/300?random=11' },
    { id: 's3', name: 'Trải Bài Tarot Tổng Quan', price: 200000, specialistName: 'Reader Minh Anh', duration: 30, description: 'Dự báo năng lượng tháng tới.', image: 'https://picsum.photos/400/300?random=12' },
  ]);

  // Mock Orders with Tracking Logs
  orders = signal<Order[]>([
    { 
      id: '101', code: 'SV2023102501', type: 'SERVICE', 
      customerName: 'Nguyễn Văn Khách', total: 350000, 
      status: 'APPROVED', 
      contactPlatform: 'ZALO',
      contactHandle: '0909123456',
      date: new Date(Date.now() - 86400000).toISOString(), 
      items: [{ name: 'Gói Chữa Lành Chuyên Sâu', specialist: 'Master Tuệ Tâm', timeSlot: '09:00, 25/10/2023' }],
      meetingLink: 'https://zalo.me/0909123456' // In reality this would be Expert's Zalo
    },
    { 
      id: '102', code: 'DH2023102499', type: 'PRODUCT', 
      customerName: 'Nguyễn Văn Khách', total: 199000, 
      status: 'SHIPPING', 
      recipientPhone: '0988777666',
      deliveryRate: 99,
      date: new Date(Date.now() - 10000000).toISOString(),
      items: [{ name: 'Nến Thơm Tinh Dầu', quantity: 1 }],
      shippingAddress: '123 Nguyễn Huệ, Quận 1, TP.HCM',
      shippingLogs: [
        { time: '08:30 25/10', status: 'Đang giao hàng', detail: 'Shipper Nguyễn Văn A đang giao đơn hàng' },
        { time: '05:00 25/10', status: 'Đã đến kho SOC', detail: 'Đơn hàng đã đến kho phân loại TP.HCM' },
        { time: '20:00 24/10', status: 'Đã lấy hàng', detail: 'Đơn vị vận chuyển đã lấy hàng từ người bán' },
        { time: '18:00 24/10', status: 'Đã thanh toán', detail: 'Hệ thống xác nhận thanh toán thành công' }
      ]
    },
  ]);

  notifications = signal<Notification[]>([
    { id: '1', title: 'Bài viết mới', message: 'Admin vừa đăng bài: "Sống chậm lại giữa thế gian vội vã"', type: 'BLOG', date: 'Vừa xong', isRead: false },
    { id: '2', title: 'Đặt lịch thành công', message: 'Lịch hẹn với Master Tuệ Tâm đã được xác nhận.', type: 'ORDER', date: '2 giờ trước', isRead: true },
  ]);

  blogs = signal<BlogPost[]>([
    { id: '1', title: 'Chữa lành đứa trẻ bên trong', excerpt: 'Hành trình tìm về tuổi thơ để xoa dịu những tổn thương...', author: 'Admin', image: 'https://picsum.photos/800/400?random=50', date: '25/10/2023', tags: ['Tâm lý', 'Chữa lành'] },
    { id: '2', title: 'Năng lượng đá thạch anh', excerpt: 'Cách sử dụng đá thạch anh để cân bằng năng lượng...', author: 'Admin', image: 'https://picsum.photos/800/400?random=51', date: '24/10/2023', tags: ['Phong thủy'] },
    { id: '3', title: 'Thiền định cho người mới', excerpt: '5 bước đơn giản để bắt đầu thói quen thiền mỗi ngày.', author: 'Admin', image: 'https://picsum.photos/800/400?random=52', date: '23/10/2023', tags: ['Thiền'] },
  ]);

  feedbacks = signal<Feedback[]>([
    { id: '1', customerName: 'Lan Hương', content: 'Sản phẩm rất thơm, đóng gói cẩn thận.', avatar: 'https://picsum.photos/100/100?random=20' },
  ]);

  recentTransactions = signal<Transaction[]>([
    { customerName: 'nguyen***', action: 'vừa đặt Dịch vụ', time: '1 phút trước' },
  ]);

  // --- Computed Stats ---
  totalRevenue = computed(() => this.orders().filter(o => o.status === 'COMPLETED' || o.status === 'PAID').reduce((acc, curr) => acc + curr.total, 0));
  totalOrders = computed(() => this.orders().length);
  lowStockCount = computed(() => this.products().filter(p => p.stock <= 5).length);

  // --- Actions ---
  addProduct(product: Omit<Product, 'id'>) {
    const newProduct = { ...product, id: Math.random().toString(36).substr(2, 9) };
    this.products.update(p => [newProduct, ...p]);
  }
  updateProduct(id: string, data: Partial<Product>) {
    this.products.update(products => products.map(p => p.id === id ? { ...p, ...data } : p));
  }
  deleteProduct(id: string) {
    this.products.update(products => products.filter(p => p.id !== id));
  }
  updateOrderStatus(id: string, status: Order['status']) {
    this.orders.update(orders => orders.map(o => o.id === id ? { ...o, status } : o));
  }

  createOrder(order: Omit<Order, 'id' | 'code' | 'date' | 'status'>) {
    const newOrder: Order = {
      ...order,
      id: Math.random().toString(36).substr(2, 9),
      code: (order.type === 'SERVICE' ? 'SV' : 'DH') + Date.now().toString().slice(-6),
      status: 'PENDING_PAYMENT',
      date: new Date().toISOString(),
      shippingLogs: order.type === 'PRODUCT' ? [{ time: 'Vừa xong', status: 'Chờ thanh toán', detail: 'Vui lòng thanh toán 100% giá trị đơn hàng' }] : undefined
    };
    this.orders.update(orders => [newOrder, ...orders]);
    this.addNotification({ title: 'Đơn hàng mới', message: `Đơn hàng ${newOrder.code} đang chờ thanh toán.`, type: 'ORDER' });
    return newOrder;
  }

  addNotification(notif: Omit<Notification, 'id' | 'date' | 'isRead'>) {
    const newNotif: Notification = { ...notif, id: Math.random().toString(36).substr(2, 9), date: 'Vừa xong', isRead: false };
    this.notifications.update(n => [newNotif, ...n]);
  }
}