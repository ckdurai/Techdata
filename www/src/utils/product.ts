export interface ProductResponse {
  products: Array<{
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    features: string[];
  }>;
}

export const getProductResponse = async (): Promise<ProductResponse> => {
  // TODO: Implement dynamic data fetching
  return {
    products: [
      {
        id: "1",
        name: "Premium Tech Solution",
        description: "Advanced technology solution for modern businesses",
        price: 199.99,
        image: "/images/products/premium.jpg",
        features: [
          "High performance",
          "Enterprise-grade security",
          "24/7 support",
          "Scalable architecture"
        ]
      },
      {
        id: "2",
        name: "Standard Solution",
        description: "Reliable technology solution for small businesses",
        price: 99.99,
        image: "/images/products/standard.jpg",
        features: [
          "Essential features",
          "Easy to use",
          "Affordable pricing",
          "Basic support"
        ]
      }
    ]
  };
};
