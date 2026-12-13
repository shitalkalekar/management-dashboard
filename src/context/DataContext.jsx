import { createContext, useContext, useCallback } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { mockUsers, mockProducts, mockOrders } from "../data/mockData";

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [users, setUsers] = useLocalStorage("users", mockUsers);
  const [products, setProducts] = useLocalStorage("products", mockProducts);
  const [orders, setOrders] = useLocalStorage("orders", mockOrders);
  const [activities, setActivities] = useLocalStorage("activities", []);

  const logActivity = useCallback(
    (message) => {
      setActivities((prev) =>
        [
          {
            id: Date.now() + Math.random(),
            message,
            time: new Date().toISOString(),
          },
          ...prev,
        ].slice(0, 20),
      );
    },
    [setActivities],
  );

  // ---------- Users ----------
  const addUser = (data) => {
    setUsers((prev) => [{ ...data, id: Date.now() }, ...prev]);
    logActivity(`New user added: ${data.name}`);
  };
  const updateUser = (id, data) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, ...data } : u)));
    logActivity(`User updated: ${data.name}`);
  };
  const deleteUser = (id) => {
    const target = users.find((u) => u.id === id);
    setUsers((prev) => prev.filter((u) => u.id !== id));
    if (target) logActivity(`User deleted: ${target.name}`);
  };

  // ---------- Products ----------
  const addProduct = (data) => {
    setProducts((prev) => [{ ...data, id: Date.now() }, ...prev]);
    logActivity(`New product added: ${data.name}`);
  };
  const updateProduct = (id, data) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...data } : p)),
    );
    logActivity(`Product updated: ${data.name}`);
  };
  const deleteProduct = (id) => {
    const target = products.find((p) => p.id === id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
    if (target) logActivity(`Product deleted: ${target.name}`);
  };

  // ---------- Orders ----------
  const updateOrderStatus = (id, status) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    logActivity(`Order ${id} marked as ${status}`);
  };

  // ---------- Reset ----------
  const resetData = () => {
    setUsers(mockUsers);
    setProducts(mockProducts);
    setOrders(mockOrders);
    setActivities([]);
  };

  const value = {
    users,
    products,
    orders,
    activities,
    addUser,
    updateUser,
    deleteUser,
    addProduct,
    updateProduct,
    deleteProduct,
    updateOrderStatus,
    resetData,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData must be used inside DataProvider");
  return ctx;
}
