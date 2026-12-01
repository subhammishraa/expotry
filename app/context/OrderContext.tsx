import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";

export type OrderItem = {
  id: string;
  date: string;
  total: number;

  customerName: string;
  customerPhone: string;
  customerAddress: string;

  items: any[];
};

type OrderContextType = {
  orders: OrderItem[];

  addOrder: (
    order: OrderItem
  ) => void;
};

const OrderContext =
  createContext<OrderContextType | null>(
    null
  );

export const OrderProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [orders, setOrders] =
    useState<OrderItem[]>([]);

  useEffect(() => {
    loadOrders();
  }, []);

  useEffect(() => {
    saveOrders();
  }, [orders]);

  const loadOrders =
    async () => {
      const data =
        await AsyncStorage.getItem(
          "orders"
        );

      if (data) {
        setOrders(
          JSON.parse(data)
        );
      }
    };

  const saveOrders =
    async () => {
      await AsyncStorage.setItem(
        "orders",
        JSON.stringify(
          orders
        )
      );
    };

  const addOrder = (
    order: OrderItem
  ) => {
    setOrders((prev) => [
      order,
      ...prev,
    ]);
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        addOrder,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => {
  const context =
    useContext(
      OrderContext
    );

  if (!context) {
    throw new Error(
      "useOrders must be used inside OrderProvider"
    );
  }

  return context;
};