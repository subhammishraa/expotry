import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";

export type Address = {
  name: string;
  phone: string;
  address: string;
};

type AddressContextType = {
  address: Address | null;
  saveAddress: (
    address: Address
  ) => void;
};

const AddressContext =
  createContext<AddressContextType | null>(
    null
  );

export const AddressProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [address, setAddress] =
    useState<Address | null>(null);

  useEffect(() => {
    loadAddress();
  }, []);

  const loadAddress =
    async () => {
      const data =
        await AsyncStorage.getItem(
          "address"
        );

      if (data) {
        setAddress(
          JSON.parse(data)
        );
      }
    };

  const saveAddress =
    async (
      address: Address
    ) => {
      setAddress(address);

      await AsyncStorage.setItem(
        "address",
        JSON.stringify(address)
      );
    };

  return (
    <AddressContext.Provider
      value={{
        address,
        saveAddress,
      }}
    >
      {children}
    </AddressContext.Provider>
  );
};

export const useAddress = () => {
  const context =
    useContext(AddressContext);

  if (!context) {
    throw new Error(
      "useAddress must be used inside AddressProvider"
    );
  }

  return context;
};