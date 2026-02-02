import React, { createContext, ReactNode, useState } from "react";

import { Product } from "./types";

type ProductContextType = {
  productList: Product[];
  addProduct: (product: Product) => void;
};

export const ProductContext = createContext<ProductContextType | undefined>(
  undefined,
);

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const [productList, setProductList] = useState<Product[]>([]);
  const addProduct = (product: Product) => {
    setProductList((prev) => [...prev, product]);
  };
  return (
    <ProductContext.Provider value={{ productList, addProduct }}>
      {children}
    </ProductContext.Provider>
  );
};
