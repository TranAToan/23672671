import React, { useEffect, useState, useReducer, useMemo } from 'react';
import { 
  View, Text, StyleSheet, FlatList, Image, Pressable, Modal, Alert, ScrollView, ActivityIndicator 
} from 'react-native';
import { fetchProducts, Product } from '../services/productApi';
import { useTheme } from '../contexts/ThemeContext';
import { useCountdown } from '../hooks/useCountdown';
import { STUDENT, VARIANT, examStamp } from '../constants/student';
import { BANNER_URL, CATEGORIES } from '../constants/data';
import { ShopButton } from '../components/ui/ShopButton';
import { ShopInput } from '../components/ui/ShopInput';
import { Typography } from '../components/ui/Typography';

type Action = { type: 'INCREMENT' } | { type: 'DECREMENT' } | { type: 'RESET' };

const quantityReducer = (state: number, action: Action): number => {
  switch (action.type) {
    case 'INCREMENT':
      return state + 1;
    case 'DECREMENT':
      return state > 1 ? state - 1 : 1;
    case 'RESET':
      return 1;
    default:
      return state;
  }
};

export default function HomeScreen() {
  const { theme, toggleTheme, colors } = useTheme();
  const { timeLeft, isExpired } = useCountdown(60);

  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('Tất cả');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [quantity, dispatch] = useReducer(quantityReducer, 1);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');
    fetchProducts(controller.signal)
      .then(setProducts)
      .catch((requestError: Error) => {
        if (requestError.name !== 'AbortError') setError('Không thể tải sản phẩm.');
      })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, [reloadKey]);

  const handleOpenModal = (product: Product) => {
    setSelectedProduct(product);
    dispatch({ type: 'RESET' });
    setModalVisible(true);
  };

  const handleConfirmOrder = () => {
    if (isExpired) return;
    Alert.alert(
      "Xác nhận đặt hàng",
      `MSSV: ${STUDENT.mssv}\nHọ tên: ${STUDENT.hoTen}\nStamp: ${examStamp()}\nMón: ${selectedProduct?.name}\nSố lượng: ${quantity}`
    );
    setModalVisible(false);
    dispatch({ type: 'RESET' });
  };

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = selectedCategory === 'Tất cả' || product.category === selectedCategory;
      const matchesQuery = product.name.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [products, query, selectedCategory]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Typography variant="h2" color={colors.text}>CampusMart_{STUDENT.mssv}</Typography>
        <Pressable onPress={toggleTheme} style={styles.themeButton}>
          <Text style={styles.themeButtonText}>{theme === 'light' ? '🌙 Tối' : '☀️ Sáng'}</Text>
        </Pressable>
      </View>

      <Text style={[styles.timerText, isExpired && styles.expiredText]}>
        {isExpired ? 'Hết giờ Flash Sale!' : `Flash Sale còn: ${timeLeft}s`}
      </Text>

      <ShopInput
        value={query}
        onChangeText={setQuery}
        placeholder={`Tìm sản phẩm - MSSV ${STUDENT.mssv}`}
        accessibilityLabel="Tìm kiếm sản phẩm"
        style={styles.search}
      />

      <Image source={{ uri: BANNER_URL }} style={styles.banner} onError={() => setError('Không thể tải banner.')} />

      {loading && <ActivityIndicator size="large" color="#007AFF" style={styles.state} />}
      {!!error && !loading && (
        <View style={styles.state}>
          <Text style={[styles.stateText, { color: colors.text }]}>{error}</Text>
          <ShopButton title="Thử lại" onPress={() => setReloadKey((value) => value + 1)} />
        </View>
      )}

      {/* 4 Chip chuẩn thứ tự Variant 1: Học tập -> Nước -> Đồ ăn -> Tất cả */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipContainer}>
        {CATEGORIES.map((cat) => (
          <Pressable 
            key={cat} 
            style={[styles.chip, selectedCategory === cat && styles.activeChip]}
            onPress={() => setSelectedCategory(cat)}
          >
            <Text style={[styles.chipText, selectedCategory === cat && styles.activeChipText]}>{cat}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <FlatList
        data={filteredProducts}
        refreshing={loading}
        onRefresh={() => setReloadKey((value) => value + 1)}
        ListEmptyComponent={!loading && !error ? <Text style={[styles.empty, { color: colors.text }]}>Không có sản phẩm phù hợp.</Text> : undefined}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable 
            style={[styles.card, { backgroundColor: colors.card }]} 
            onPress={() => handleOpenModal(item)}
          >
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.info}>
              <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>{item.name}</Text>
              <Text style={[styles.category, { color: colors.text }]}>{item.category}</Text>
              <Text style={styles.price}>{item.price} đ</Text>
            </View>
          </Pressable>
        )}
      />

      <View style={styles.watermark}>
        <Text style={styles.watermarkText}>{STUDENT.hoTen} - {STUDENT.mssv}</Text>
      </View>

      <Modal
        animationType={VARIANT.modalAnimation}
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.card }]}>
            {selectedProduct && (
              <>
                <Image source={{ uri: selectedProduct.image }} style={styles.modalImage} />
                <Text style={[styles.modalTitle, { color: colors.text }]}>{selectedProduct.name}</Text>
                <Text style={[styles.modalCategory, { color: colors.text }]}>Loại: {selectedProduct.category}</Text>
                <Text style={styles.modalPrice}>{selectedProduct.price} đ</Text>
                <Text style={[styles.modalDesc, { color: colors.text }]} numberOfLines={2}>
                  {selectedProduct.description}
                </Text>

                <View style={styles.qtyContainer}>
                  <Pressable style={styles.qtyBtn} onPress={() => dispatch({ type: 'DECREMENT' })}>
                    <Text style={styles.qtyBtnText}>-</Text>
                  </Pressable>
                  <Text style={[styles.qtyValue, { color: colors.text }]}>{quantity}</Text>
                  <Pressable style={styles.qtyBtn} onPress={() => dispatch({ type: 'INCREMENT' })}>
                    <Text style={styles.qtyBtnText}>+</Text>
                  </Pressable>
                </View>

                <Pressable 
                  style={[styles.confirmBtn, isExpired && styles.disabledBtn]} 
                  onPress={handleConfirmOrder}
                  disabled={isExpired}
                >
                  <Text style={styles.confirmText}>{isExpired ? 'Đã khóa (Hết giờ)' : 'Xác nhận'}</Text>
                </Pressable>

                <Pressable style={styles.closeBtn} onPress={() => setModalVisible(false)}>
                  <Text style={styles.closeText}>Đóng</Text>
                </Pressable>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, paddingTop: 40 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  title: { fontSize: 18, fontWeight: 'bold' },
  search: { marginBottom: 10 },
  banner: { width: '100%', height: 150, resizeMode: 'cover', borderRadius: 8, marginBottom: 10 },
  state: { alignItems: 'center', justifyContent: 'center', padding: 16, gap: 10 },
  stateText: { textAlign: 'center', marginBottom: 8 },
  empty: { textAlign: 'center', padding: 24 },
  themeButton: { backgroundColor: '#007AFF', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6 },
  themeButtonText: { color: '#FFF', fontWeight: 'bold' },
  timerText: { textAlign: 'center', color: 'red', fontWeight: 'bold', marginBottom: 10 },
  expiredText: { color: 'gray' },
  chipContainer: { maxHeight: 50, marginBottom: 10 },
  chip: { paddingHorizontal: 16, paddingVertical: 8, backgroundColor: '#e0e0e0', borderRadius: 20, marginRight: 8, height: 36, justifyContent: 'center' },
  activeChip: { backgroundColor: '#007AFF' },
  chipText: { color: '#333', fontWeight: '600' },
  activeChipText: { color: '#FFF' },
  card: { flexDirection: 'row', padding: 10, borderRadius: 8, marginBottom: 10, alignItems: 'center' },
  image: { width: 60, height: 60, resizeMode: 'contain', marginRight: 10 },
  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: 'bold' },
  category: { fontSize: 12, opacity: 0.7, marginVertical: 2 },
  price: { color: '#e74c3c', fontWeight: 'bold' },
  watermark: { padding: 4, alignItems: 'center', opacity: 0.5 },
  watermarkText: { fontSize: 10, fontStyle: 'italic' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { width: '85%', padding: 20, borderRadius: 12, alignItems: 'center' },
  modalImage: { width: 100, height: 100, resizeMode: 'contain', marginBottom: 10 },
  modalTitle: { fontSize: 16, fontWeight: 'bold', textAlign: 'center', marginBottom: 5 },
  modalCategory: { fontSize: 14, marginBottom: 5 },
  modalPrice: { fontSize: 16, fontWeight: 'bold', color: '#e74c3c', marginBottom: 5 },
  modalDesc: { fontSize: 12, textAlign: 'center', marginBottom: 15, opacity: 0.8 },
  qtyContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  qtyBtn: { backgroundColor: '#ddd', width: 35, height: 35, justifyContent: 'center', alignItems: 'center', borderRadius: 4 },
  qtyBtnText: { fontSize: 18, fontWeight: 'bold' },
  qtyValue: { marginHorizontal: 20, fontSize: 18, fontWeight: 'bold' },
  confirmBtn: { backgroundColor: '#27ae60', paddingVertical: 10, paddingHorizontal: 30, borderRadius: 6, marginBottom: 10, width: '100%', alignItems: 'center' },
  disabledBtn: { backgroundColor: '#95a5a6' },
  confirmText: { color: '#FFF', fontWeight: 'bold' },
  closeBtn: { paddingVertical: 8 },
  closeText: { color: '#e74c3c', fontWeight: 'bold' }
});