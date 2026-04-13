import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  Dimensions,
  ScrollView,
} from 'react-native';
import styles from './styles';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
import { getProductDetail } from '../../api/productService';
import { Colors } from '../../assets/styles/Colors';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import Rating from '../../components/rating';
import DeviceInfo from 'react-native-device-info';

const ImageSlider = ({ images = [] }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef(null);

  const normalizedImages = images.map((img, index) => ({
    id: String(index),
    uri: typeof img === 'string' ? img : img.uri,
  }));

  const onScroll = (event) => {
    const slideIndex = Math.round(
      event.nativeEvent.contentOffset.x / SCREEN_WIDTH,
    );
    setActiveIndex(slideIndex);
  };

  return (
    <View style={styles.sliderContainer}>
      <FlatList
        ref={flatListRef}
        data={normalizedImages}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
        renderItem={({ item }) => (
          <View style={styles.slideWrapper}>
            <Image
              source={{ uri: item.uri }}
              style={styles.slideImage}
              resizeMode="contain"
            />
          </View>
        )}
      />
      {normalizedImages.length > 1 && (
        <View style={styles.dotContainer}>
          {normalizedImages.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                activeIndex === index ? styles.dotActive : styles.dotInactive,
              ]}
            />
          ))}
        </View>
      )}
    </View>
  );
};


const ProductDetailScreen = (props) => {
  const productId = props?.route?.params?.productId ?? null;
  const navigation = useNavigation();
  const deviceVersion = Number(DeviceInfo.getSystemVersion());

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(0);

  const fetchProductDetail = useCallback(async () => {
    try {
      const response = await getProductDetail(productId);

      const productObject = response?.data?.[0] || null;

      setProduct(productObject);

    } catch (err) {
      console.log('API Error:', err?.response?.data || err.message);
    }
  }, [productId]);

  useEffect(() => {
    fetchProductDetail();
  }, [fetchProductDetail]);

  const sliderImages = product?.images || [];

  const handleDecrement = () =>
    setQuantity((prev) => (prev > 1 ? prev - 1 : 0));

  const handleIncrement = () => setQuantity((prev) => prev + 1);

  const handleBack = () => navigation.goBack();
  const handleAddToCart = () => console.log('Add to cart pressed', { product, quantity });
  const handleBuyNow = () => console.log('Buy now pressed', { product, quantity });


  return (
    <View style={styles.container}>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        <View style={styles.imageSection}>
          <TouchableOpacity
            style={[styles.backBtn, deviceVersion > 14 ? { top: 45 } : { top: 5 }]}
            onPress={handleBack}
            activeOpacity={0.7}
          >
            <Ionicons name="arrow-back" size={30} color={Colors.black} />
          </TouchableOpacity>
          <ImageSlider images={sliderImages} />
        </View>
        <View style={styles.infoCard}>
          <View style={styles.namePriceRow}>
            <View style={styles.nameSection}>
              <Text style={styles.productName}>{product?.title}</Text>
              <Text style={styles.productCategory}>
                {product?.brand ? `${product.brand} · ` : ''}
                {product?.category}
              </Text>
              <View style={styles.ratingWrap}>
                <Rating rating={product?.rating} size={20} />
              </View>
            </View>

            <View style={styles.priceSection}>
              <Text style={styles.priceLabel}>Price</Text>
              <Text style={styles.priceValue}>₱ {product?.price}</Text>
            </View>
          </View>
          <View style={styles.quantityRow}>
            {quantity === 0 ? (
              <TouchableOpacity
                style={styles.addInitialBtn}
                onPress={handleIncrement}
                activeOpacity={0.8}
              >
                <Text style={styles.addInitialBtnText}>Add</Text>
              </TouchableOpacity>
            ) : (
              <View style={styles.counterRow}>
                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={handleDecrement}
                  activeOpacity={0.7}
                >
                  <Text style={styles.qtyBtnText}>−</Text>
                </TouchableOpacity>

                <Text style={styles.qtyValue}>{quantity}</Text>

                <TouchableOpacity
                  style={[styles.qtyBtn, styles.qtyBtnPlus]}
                  onPress={handleIncrement}
                  activeOpacity={0.7}
                >
                  <Text style={[styles.qtyBtnText, styles.qtyBtnPlusText]}>+</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
          <Text style={styles.descriptionTitle}>Description</Text>
          <Text style={styles.descriptionText}>{product?.description}</Text>

          <View style={styles.bottomSpacer} />
        </View>
      </ScrollView>
      <View style={[styles.stickyBottom, { paddingBottom: deviceVersion > 14 ? 48 : 14 }]}>
        <TouchableOpacity
          style={styles.cartBtn}
          onPress={handleAddToCart}
          activeOpacity={0.8}
        >
          <Image
            source={require('../../assets/images/bag.png')}
            style={styles.cartImage}
            resizeMode="contain"
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buyNowBtn}
          onPress={handleBuyNow}
          activeOpacity={0.85}
        >
          <Text style={styles.buyNowText}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    </View >
  );
};

export default ProductDetailScreen;