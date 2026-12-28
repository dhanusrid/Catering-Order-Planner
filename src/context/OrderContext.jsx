import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  INITIAL_CUSTOMERS,
  INITIAL_FOODS,
  INITIAL_ORDERS,
  CATEGORIES as INITIAL_CATEGORIES,
} from '../data/mockData';
import { SERVICE_FEE_RATE, TAX_RATE } from '../utils/calculations';

const OrderContext = createContext(null);

const STORAGE_KEYS = {
  customers: 'cop_customers_v1',
  foods: 'cop_foods_v2',
  orders: 'cop_orders_v1',
  categories: 'cop_categories_v2',
  cart: 'cop_cart_v1',
};

const loadState = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw);
  } catch {
    // fallback to initial mock data
  }
  return fallback;
};

export const OrderProvider = ({ children }) => {
  const [customers, setCustomers] = useState(() => loadState(STORAGE_KEYS.customers, INITIAL_CUSTOMERS));
  const [foods, setFoods] = useState(() => loadState(STORAGE_KEYS.foods, INITIAL_FOODS));
  const [orders, setOrders] = useState(() => loadState(STORAGE_KEYS.orders, INITIAL_ORDERS));
  const [categories, setCategories] = useState(() => loadState(STORAGE_KEYS.categories, INITIAL_CATEGORIES));
  const [cart, setCart] = useState(() => loadState(STORAGE_KEYS.cart, []));

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.customers, JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.foods, JSON.stringify(foods));
  }, [foods]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.categories, JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);

  // Cart Actions
  const addToCart = (food, quantity = 1) => {
    const safeQty = Math.max(1, Number(quantity) || 1);
    setCart((prev) => {
      const existing = prev.find((item) => item.id === food.id);
      if (existing) {
        return prev.map((item) =>
          item.id === food.id ? { ...item, quantity: item.quantity + safeQty } : item
        );
      }
      return [
        ...prev,
        {
          id: food.id,
          name: food.name,
          category: food.category,
          isVeg: food.isVeg ?? true,
          pricePerPerson: Number(food.pricePerPerson) || 0,
          image: food.image,
          quantity: safeQty,
        },
      ];
    });
  };

  const updateCartQuantity = (foodId, quantity) => {
    const safeQty = Math.floor(Number(quantity) || 0);
    if (safeQty <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== foodId));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === foodId ? { ...item, quantity: safeQty } : item))
    );
  };

  const removeFromCart = (foodId) => {
    setCart((prev) => prev.filter((item) => item.id !== foodId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotals = useMemo(() => {
    const totalPlates = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.pricePerPerson * item.quantity, 0);
    const serviceFee = subtotal * SERVICE_FEE_RATE;
    const tax = subtotal * TAX_RATE;
    const totalAmount = subtotal + serviceFee + tax;
    return {
      totalPlates,
      subtotal: Number(subtotal.toFixed(2)),
      serviceFee: Number(serviceFee.toFixed(2)),
      tax: Number(tax.toFixed(2)),
      totalAmount: Number(totalAmount.toFixed(2)),
    };
  }, [cart]);

  // Customer CRUD
  const addCustomer = (customerData) => {
    const newCustomer = {
      ...customerData,
      id: `cust-${Date.now()}`,
      totalOrders: 0,
      totalSpent: 0,
      joinedDate: new Date().toISOString().slice(0, 10),
    };
    setCustomers((prev) => [newCustomer, ...prev]);
    return newCustomer;
  };

  const updateCustomer = (id, updates) => {
    setCustomers((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
  };

  const deleteCustomer = (id) => {
    setCustomers((prev) => prev.filter((c) => c.id !== id));
  };

  // Food CRUD
  const addFood = (foodData) => {
    const newFood = {
      ...foodData,
      id: `food-${Date.now()}`,
      pricePerPerson: Number(foodData.pricePerPerson) || 0,
      isVeg: foodData.isVeg ?? true,
      available: foodData.available ?? true,
    };
    setFoods((prev) => [newFood, ...prev]);
    return newFood;
  };

  const updateFood = (id, updates) => {
    setFoods((prev) =>
      prev.map((f) =>
        f.id === id
          ? { ...f, ...updates, pricePerPerson: Number(updates.pricePerPerson ?? f.pricePerPerson) }
          : f
      )
    );
  };

  const deleteFood = (id) => {
    setFoods((prev) => prev.filter((f) => f.id !== id));
  };

  // Order CRUD
  const addOrder = (orderData) => {
    const nextNum = 1041 + orders.length;
    const newOrder = {
      ...orderData,
      id: `ord-${Date.now()}`,
      orderNumber: `COP-2026-${nextNum}`,
      status: orderData.status || 'Pending',
      paymentStatus: orderData.paymentStatus || 'Unpaid',
    };
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  const updateOrderStatus = (id, status) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  };

  const updateOrderPayment = (id, paymentStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, paymentStatus } : o)));
  };

  const deleteOrder = (id) => {
    setOrders((prev) => prev.filter((o) => o.id !== id));
  };

  // Category CRUD
  const addCategory = (categoryData) => {
    const newCat = {
      ...categoryData,
      id: `cat-${Date.now()}`,
      itemCount: 0,
    };
    setCategories((prev) => [...prev, newCat]);
  };

  const deleteCategory = (id) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <OrderContext.Provider
      value={{
        customers,
        foods,
        orders,
        categories,
        cart,
        cartTotals,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        addCustomer,
        updateCustomer,
        deleteCustomer,
        addFood,
        updateFood,
        deleteFood,
        addOrder,
        updateOrderStatus,
        updateOrderPayment,
        deleteOrder,
        addCategory,
        deleteCategory,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error('useOrders must be used within an OrderProvider');
  return ctx;
};
