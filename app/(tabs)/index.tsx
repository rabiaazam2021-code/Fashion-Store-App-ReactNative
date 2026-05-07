import React, { useEffect, useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  Image, 
  FlatList, 
  ActivityIndicator, 
  SafeAreaView, 
  StatusBar, 
  TouchableOpacity 
} from 'react-native';
import { db } from '../../services/firebaseConfig'; 
import { collection, getDocs } from 'firebase/firestore';

export default function HomeScreen() {
  // Products storage aur Loading state
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Firestore se data fetch karne ka function
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "products"));
        const items = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setProducts(items);
      } catch (error) {
        console.error("Firebase Fetch Error: ", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Jab tak data load ho raha ho
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#1A1A1A" />
        <Text style={{ marginTop: 10, color: '#8E8E93', letterSpacing: 1 }}>
          LOADING COLLECTION...
        </Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* 1. Header Section - Premium Look */}
      <View style={styles.header}>
        <Text style={styles.title}>FASHION HUB</Text>
        <View style={styles.line} />
        <Text style={styles.subtitle}>EXCLUSIVE COLLECTION</Text>
      </View>

      {/* 2. Products List */}
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.productCard}>
            {/* Image Section */}
            <Image 
              source={{ uri: item.image || 'https://via.placeholder.com/400' }} 
              style={styles.productImage} 
              resizeMode="cover"
            />
            
            {/* Info Section */}
            <View style={styles.productInfo}>
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.productPrice}>Rs. {item.price}</Text>
              
              {/* Add to Cart Button */}
              <TouchableOpacity 
                style={styles.cartButton}
                activeOpacity={0.7}
                onPress={() => alert(`${item.name} added to cart!`)}
              >
                <Text style={styles.cartButtonText}>ADD TO CART</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.center}>
            <Text style={{ color: '#8E8E93' }}>No products found in Firestore.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

// 3. Styles - Professional & Attractive
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA', 
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    paddingVertical: 25,
    backgroundColor: '#fff',
    alignItems: 'center',
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
  },
  title: {
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: 6,
    color: '#1A1A1A',
  },
  line: {
    width: 30,
    height: 2,
    backgroundColor: '#1A1A1A',
    marginVertical: 8,
  },
  subtitle: {
    fontSize: 10,
    color: '#8E8E93',
    letterSpacing: 2,
    fontWeight: '700',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },
  productCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    marginBottom: 30,
    overflow: 'hidden',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
  },
  productImage: {
    width: '100%',
    height: 350,
    backgroundColor: '#F2F2F7',
  },
  productInfo: {
    padding: 20,
    alignItems: 'center',
  },
  productName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A1A1A',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  productPrice: {
    fontSize: 16,
    color: '#FF3B30', 
    marginTop: 5,
    fontWeight: '700',
  },
  cartButton: {
    backgroundColor: '#1A1A1A',
    width: '100%',
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 20,
    alignItems: 'center',
  },
  cartButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 2,
  },
});