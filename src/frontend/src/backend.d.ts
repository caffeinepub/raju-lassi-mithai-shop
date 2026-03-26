import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface Category {
    name: string;
    description: string;
}
export interface ShopOrder {
    id: bigint;
    customerName: string;
    status: OrderStatus;
    paymentMethod: PaymentMethod;
    createdAt: bigint;
    deliveryType: DeliveryType;
    address: string;
    phone: string;
    items: Array<OrderItem>;
}
export interface OrderItem {
    name: string;
    pricePaisa: bigint;
    productId: string;
    quantity: bigint;
}
export interface Product {
    id: string;
    name: string;
    pricePaisa: bigint;
    description: string;
    available: boolean;
    category: string;
    image?: ExternalBlob;
}
export enum DeliveryType {
    pickup = "pickup",
    delivery = "delivery"
}
export enum OrderStatus {
    preparing = "preparing",
    cancelled = "cancelled",
    pending = "pending",
    outForDelivery = "outForDelivery",
    delivered = "delivered"
}
export enum PaymentMethod {
    cod = "cod"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addCategory(name: string, description: string): Promise<void>;
    addProduct(product: Product): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    cancelOrder(orderId: bigint): Promise<void>;
    createOrder(customerName: string, phone: string, address: string, deliveryType: DeliveryType, paymentMethod: PaymentMethod, items: Array<OrderItem>): Promise<bigint>;
    deleteCategory(name: string): Promise<void>;
    deleteProduct(id: string): Promise<void>;
    getAllCategories(): Promise<Array<Category>>;
    getAllOrders(): Promise<Array<ShopOrder>>;
    getAllProducts(): Promise<Array<Product>>;
    getCallerUserRole(): Promise<UserRole>;
    getOrder(orderId: bigint): Promise<ShopOrder>;
    getOrdersByStatus(status: OrderStatus): Promise<Array<ShopOrder>>;
    getProduct(id: string): Promise<Product>;
    getProductsByCategory(category: string): Promise<Array<Product>>;
    isCallerAdmin(): Promise<boolean>;
    seedCategories(): Promise<void>;
    updateCategory(name: string, description: string): Promise<void>;
    updateOrderStatus(orderId: bigint, status: OrderStatus): Promise<void>;
    updateProduct(product: Product): Promise<void>;
}
