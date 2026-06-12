import React from "react";

export const ProductList = () => {
  const product = [
    { id: 1, name: "Product 1", price: 100 },
    { id: 2, name: "Product 2", price: 200 },
    { id: 3, name: "Product 3", price: 300 },
  ];

  return (
    <div>
      {product
        .filter((item) => item.price > 100)
        .map((item) => (
          <div key={item.id}>
            <h2>{item.name}</h2>
            <p>Price: {item.price}</p>
          </div>
        ))}
    </div>
  );
};