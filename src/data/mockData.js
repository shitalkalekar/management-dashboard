export const mockUsers = [
  { id: 1, name: "Aarav Sharma", email: "aarav@example.com", phone: "9876543210", role: "Admin", status: "Active" },
  { id: 2, name: "Priya Patil", email: "priya@example.com", phone: "9822012345", role: "Manager", status: "Active" },
  { id: 3, name: "Rohan Deshmukh", email: "rohan@example.com", phone: "9890098900", role: "Staff", status: "Inactive" },
  { id: 4, name: "Sneha Joshi", email: "sneha@example.com", phone: "9765432109", role: "Staff", status: "Active" },
  { id: 5, name: "Vikram Kulkarni", email: "vikram@example.com", phone: "9921123456", role: "Manager", status: "Active" },
  { id: 6, name: "Neha Gupta", email: "neha@example.com", phone: "9545612378", role: "Staff", status: "Inactive" },
  { id: 7, name: "Amit Verma", email: "amit@example.com", phone: "9604567890", role: "Staff", status: "Active" },
  { id: 8, name: "Kavita More", email: "kavita@example.com", phone: "9850011223", role: "Admin", status: "Active" },
];

export const mockProducts = [
  { id: 1, name: "Wireless Mouse", category: "Electronics", price: 799, stock: 45 },
  { id: 2, name: "Mechanical Keyboard", category: "Electronics", price: 3499, stock: 8 },
  { id: 3, name: "Cotton T-Shirt", category: "Clothing", price: 599, stock: 120 },
  { id: 4, name: "Running Shoes", category: "Footwear", price: 2999, stock: 0 },
  { id: 5, name: "Office Chair", category: "Furniture", price: 8999, stock: 5 },
  { id: 6, name: "Notebook Pack", category: "Stationery", price: 249, stock: 300 },
  { id: 7, name: "Bluetooth Speaker", category: "Electronics", price: 1999, stock: 22 },
  { id: 8, name: "Denim Jacket", category: "Clothing", price: 2499, stock: 9 },
];

export const mockOrders = [
  { id: "ORD-1001", customer: "Aarav Sharma", date: "2026-07-05", amount: 4298, status: "Completed" },
  { id: "ORD-1002", customer: "Priya Patil", date: "2026-07-18", amount: 799, status: "Completed" },
  { id: "ORD-1003", customer: "Rohan Deshmukh", date: "2026-08-02", amount: 8999, status: "Processing" },
  { id: "ORD-1004", customer: "Sneha Joshi", date: "2026-08-14", amount: 1198, status: "Pending" },
  { id: "ORD-1005", customer: "Vikram Kulkarni", date: "2026-09-09", amount: 2999, status: "Cancelled" },
  { id: "ORD-1006", customer: "Neha Gupta", date: "2026-09-21", amount: 3499, status: "Completed" },
  { id: "ORD-1007", customer: "Amit Verma", date: "2026-10-11", amount: 1999, status: "Pending" },
  { id: "ORD-1008", customer: "Kavita More", date: "2026-10-27", amount: 5098, status: "Processing" },
  { id: "ORD-1009", customer: "Aarav Sharma", date: "2026-11-08", amount: 599, status: "Completed" },
  { id: "ORD-1010", customer: "Priya Patil", date: "2026-11-23", amount: 2499, status: "Pending" },
  { id: "ORD-1011", customer: "Sneha Joshi", date: "2026-12-04", amount: 6498, status: "Completed" },
  { id: "ORD-1012", customer: "Amit Verma", date: "2026-12-10", amount: 249, status: "Processing" },
];

export const ORDER_STATUSES = ["Pending", "Processing", "Completed", "Cancelled"];
export const USER_ROLES = ["Admin", "Manager", "Staff"];
export const PRODUCT_CATEGORIES = ["Electronics", "Clothing", "Footwear", "Furniture", "Stationery"];