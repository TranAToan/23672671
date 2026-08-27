export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description?: string;
}

export const fetchProducts = async (signal?: AbortSignal): Promise<Product[]> => {
  const response = await fetch('https://fakestoreapi.com/products?limit=8', { signal });
  if (!response.ok) {
    throw new Error('Không thể tải danh sách sản phẩm');
  }

  const data = await response.json();
  const categoriesMap: Record<string, string> = {
    "men's clothing": 'Học tập',
    jewelery: 'Đồ ăn',
    electronics: 'Nước',
    "women's clothing": 'Học tập',
  };

  return data.map((item: { id: number; title: string; price: number; category: string; image: string; description: string }) => ({
    id: String(item.id),
    name: item.title,
    price: Math.round((item.price / 10) * 16000),
    category: categoriesMap[item.category] || 'Học tập',
    image: item.image,
    description: item.description,
  }));
};