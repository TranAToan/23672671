// src/constants/student.ts
export const STUDENT = {
  hoTen: 'TRAN A TOAN',
  mssv: '23672671',
};

export const SEED = 671;

export const VARIANT = {
  watermarkPosition: 'bottom', // Watermark ở Dưới
  toggleThemeType: 'pressable', // Nút Sáng/Tối dạng Pressable
  modalAnimation: 'fade' as const, // Mở Modal dạng fade
};

export const BANNER_IMAGE_ID = (SEED % 50) + 10;
export const PRICE_MULTIPLIER = (SEED % 20) * 1000 + 10000;
export const CATEGORIES = ['Học tập', 'Nước', 'Đồ ăn', 'Tất cả'];
export const BANNER_URL = `https://picsum.photos/id/${BANNER_IMAGE_ID}/600/300`;

export const examStamp = () => {
  const hash = (SEED * 9301 + 49297) % 233280;
  return hash.toString(16).toUpperCase();
};