import { PRICE_MULTIPLIER } from '../constants/student';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
}

export const fetchProducts = async (): Promise<Product[]> => {
  const response = await fetch('https://fakestoreapi.com/products?limit=8');
  if (!response.ok) {
    throw new Error('Không thể tải danh sách sản phẩm');
  }
  const data = await response.json();

  const categoriesMap: { [key: string]: string } = {
    "men's clothing": 'Học tập',
    "jewelery": 'Đồ ăn',
    "electronics": 'Nước',
    "women's clothing": 'Học tập',
  };

  return data.map((item: any) => ({
    id: String(item.id),
    name: item.title,
    price: Math.round((item.price / 10) * PRICE_MULTIPLIER),
    category: categoriesMap[item.category] || 'Học tập',
    image: item.image,
  }));
};