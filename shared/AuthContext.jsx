"use client";
import { createContext, useContext, useState } from "react";
const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMenu, setMenu] = useState(false);
  const [isShop, setIsShop] = useState(false);
  const [gridView, setGridView] = useState(true);
  const [isOpenFilter, setIsOpenFilter] = useState(false);
  const [isModal, setIsModal] = useState(false);
  const [totalPrice, setTotalPrice] = useState(null);
  const [addCart, setAddCart] = useState([]);
  return (
    <AuthContext.Provider
      value={{
        isOpen,
        setIsOpen,
        isMenu,
        setMenu,
        isShop,
        setIsShop,
        gridView,
        setGridView,
        isOpenFilter,
        setIsOpenFilter,
        isModal,
        setIsModal,
        addCart,
        setAddCart,
        totalPrice,
        setTotalPrice,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
