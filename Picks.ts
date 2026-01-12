interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  createdAt: Date;
}

type ProductPreview = Pick<Product, "name" | "price">;

function getProductPreview(product: Product): ProductPreview {
  return {
    name: product.name,
    price: product.price,
  };
}

const fullProduct: Product = {
  id: 1,
  name: "Laptop",
  description: "faker",
  price: 1500,
  stock: 30,
  createdAt: new Date(),
};

const preview = getProductPreview(fullProduct);
