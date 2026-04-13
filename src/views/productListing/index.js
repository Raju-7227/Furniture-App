import React, { useState, useMemo, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  SafeAreaView,
  StatusBar,
  SectionList,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { getProductList } from '../../api/productService';
import Rating from '../../components/rating';
import Icon from 'react-native-vector-icons/MaterialIcons';
import IonIcon from 'react-native-vector-icons/Ionicons';
import styles from './styles';
import { Colors } from '../../assets/styles/Colors';
import { useNavigation } from '@react-navigation/native';
import DeviceInfo from 'react-native-device-info';


const getDateLabel = (isoString) => {
  if (!isoString) return 'Unknown';
  const created = new Date(isoString);
  const now = new Date();
  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterdayMidnight = new Date(todayMidnight);
  yesterdayMidnight.setDate(yesterdayMidnight.getDate() - 1);
  const createdMidnight = new Date(created.getFullYear(), created.getMonth(), created.getDate());
  if (createdMidnight.getTime() === todayMidnight.getTime()) return 'Today';
  if (createdMidnight.getTime() === yesterdayMidnight.getTime()) return 'Yesterday';
  const day = created.getDate();
  const month = created.toLocaleString('default', { month: 'long' });
  return `${day} ${month}`;
};

const mapApiProduct = (item) => ({
  id: String(item.id),
  name: item.title ?? 'Unnamed Product',
  price: `₱ ${Number(item.price ?? 0).toLocaleString('en-PH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`,
  rating: Number(Number(item.rating ?? 0).toFixed(1)),
  image: item.thumbnail ?? '',
  liked: false,
  date: getDateLabel(item?.meta?.createdAt),
  availabilityStatus: item.availabilityStatus ?? '',
  brand: item.brand ?? '',
  category: item.category ?? '',
  discountPercentage: item.discountPercentage ?? 0,
});


const buildSections = (products, viewMode) => {
  const grouped = {};
  const order = [];
  products.forEach((p) => {
    if (!grouped[p.date]) {
      grouped[p.date] = [];
      order.push(p.date);
    }
    grouped[p.date].push(p);
  });
  return order.map((date) => ({
    title: date,
    rawData: grouped[date],
    data:
      viewMode === 'grid'
        ? [{ _gridSentinel: true, id: `sentinel-${date}` }]
        : grouped[date],
  }));
};

const HeartIcon = ({ filled }) => (
  <IonIcon name="heart" size={22} color={filled ? 'red' : Colors.grey} />
);

const GridCard = ({ item, cartCount, onAdd, onRemove, liked, onToggleLike }) => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      activeOpacity={0.5}
      style={styles.gridCard}
      onPress={() => navigation.navigate('productDetail', { productId: item.id })}
    >
      <View style={styles.gridCardTop}>
        <View style={styles.gridRatingRow}>
          <Icon name="star" size={20} color={Colors.starColor} />
          <Text style={styles.gridRatingText}>{item.rating}</Text>
        </View>
        <TouchableOpacity onPress={onToggleLike} style={styles.heartBtn}>
          <HeartIcon filled={liked} />
        </TouchableOpacity>
      </View>
      <View style={styles.gridImage}>
        <Image source={{ uri: item.image }} style={styles.img} resizeMode="contain" />
      </View>

      <Text style={styles.gridName} numberOfLines={2}>{item.name}</Text>

      <View style={styles.gridBottom}>
        <Text style={styles.gridPrice}>{item.price}</Text>

        {cartCount === 0 ? (
          <TouchableOpacity style={styles.addBtn} onPress={onAdd} activeOpacity={0.8}>
            <Text style={styles.addBtnText}>+</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.counterRow}>
            <TouchableOpacity style={styles.counterBtn} onPress={onRemove} activeOpacity={0.8}>
              <Text style={styles.counterBtnText}>−</Text>
            </TouchableOpacity>
            <Text style={styles.counterValue}>{cartCount}</Text>
            <TouchableOpacity style={styles.counterBtn} onPress={onAdd} activeOpacity={0.8}>
              <Text style={styles.counterBtnText}>+</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};


const ListCard = ({ item, cartCount, onAdd, onRemove, liked, onToggleLike }) => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      activeOpacity={0.5}
      style={styles.listCard}
      onPress={() => navigation.navigate('productDetail', { productId: item.id })}
    >
      <View style={styles.imgView}>
        <Image source={{ uri: item.image }} style={styles.listImage} resizeMode="contain" />

        <TouchableOpacity
          style={styles.listHeartBtn}
          onPress={onToggleLike}
          activeOpacity={0.8}
        >
          <HeartIcon filled={liked} />
        </TouchableOpacity>
      </View>

      <View style={styles.listInfo}>
        <Text style={styles.listName} numberOfLines={2}>{item.name}</Text>

        <Rating rating={Number(item?.rating)} />

        <View style={styles.listBottomRow}>
          <Text style={styles.listPrice}>{item.price}</Text>

          {cartCount === 0 ? (
            <TouchableOpacity style={styles.listAddBtn} onPress={onAdd} activeOpacity={0.8}>
              <Text style={styles.listAddBtnText}>+</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.listCounterRow}>
              <TouchableOpacity style={styles.listCounterBtn} onPress={onRemove} activeOpacity={0.8}>
                <Text style={styles.listCounterBtnText}>−</Text>
              </TouchableOpacity>
              <Text style={styles.listCounterValue}>{cartCount}</Text>
              <TouchableOpacity style={styles.listCounterBtn} onPress={onAdd} activeOpacity={0.8}>
                <Text style={styles.listCounterBtnText}>+</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const SectionHeader = ({ title }) => (
  <View style={styles.sectionHeader}>
    <Text style={styles.sectionTitle}>
      {title.charAt(0).toUpperCase() + title.slice(1)}
    </Text>
  </View>
);

const GridSection = ({ data, cartCounts, likedItems, onAdd, onRemove, onToggleLike }) => {
  const rows = [];
  for (let i = 0; i < data.length; i += 2) {
    const pair = data.slice(i, i + 2);
    rows.push(
      <View key={i} style={styles.gridPairRow}>
        {pair.map((item) => (
          <GridCard
            key={item.id}
            item={item}
            cartCount={cartCounts[item.id] ?? 0}
            liked={likedItems[item.id] ?? false}
            onAdd={() => onAdd(item.id)}
            onRemove={() => onRemove(item.id)}
            onToggleLike={() => onToggleLike(item.id)}
          />
        ))}
        {pair.length === 1 && <View style={styles.gridPlaceholder} />}
      </View>
    );
  }
  return <View style={styles.gridSectionWrap}>{rows}</View>;
};

const ProductListingScreen = () => {
  const [viewMode, setViewMode] = useState('list');
  const [searchText, setSearchText] = useState('');
  const [focused, setFocused] = useState(false);
  const deviceVersion = Number(DeviceInfo.getSystemVersion());
  const navigation = useNavigation();

  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const [cartCounts, setCartCounts] = useState({});

  const [likedItems, setLikedItems] = useState({});

  const handleAdd = useCallback((id) => {
    setCartCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  }, []);

  const handleRemove = useCallback((id) => {
    setCartCounts((prev) => {
      const current = prev[id] ?? 0;
      if (current <= 1) {
        const updated = { ...prev };
        delete updated[id];
        return updated;
      }
      return { ...prev, [id]: current - 1 };
    });
  }, []);

  const handleToggleLike = useCallback((id) => {
    setLikedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const fetchProducts = useCallback(async (isRefresh = false) => {
    try {
      isRefresh ? setRefreshing(true) : setLoading(true);
      setError(null);
      const response = await getProductList();
      const raw = Array.isArray(response?.data?.products)
        ? response.data.products
        : Array.isArray(response?.products)
          ? response.products
          : [];
      setAllProducts(raw.map(mapApiProduct));
    } catch (err) {
      console.log('API Error:', err);
      setError('Failed to load products. Pull down to retry.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // ── Search Filter ──────────────────────────────────────────────────────────
  const filtered = useMemo(() => {
    if (!searchText.trim()) return allProducts;
    const q = searchText.toLowerCase();
    return allProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(q)
    );
  }, [searchText, allProducts]);

  const totalCount = filtered.length;

  const sections = useMemo(
    () => buildSections(filtered, viewMode),
    [filtered, viewMode],
  );

  const renderItem = ({ item, section }) => {
    if (viewMode === 'grid') {
      return (
        <GridSection
          data={section.rawData}
          cartCounts={cartCounts}
          likedItems={likedItems}
          onAdd={handleAdd}
          onRemove={handleRemove}
          onToggleLike={handleToggleLike}
        />
      );
    }
    if (item._gridSentinel) return null;
    return (
      <View style={styles.listItemWrap}>
        <ListCard
          item={item}
          cartCount={cartCounts[item.id] ?? 0}
          liked={likedItems[item.id] ?? false}
          onAdd={() => handleAdd(item.id)}
          onRemove={() => handleRemove(item.id)}
          onToggleLike={() => handleToggleLike(item.id)}
        />
      </View>
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.loadingWrap}>
          <ActivityIndicator size="large" color={Colors.black} />
          <Text style={styles.loadingText}>Loading products…</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={[styles.header, deviceVersion > 14 ? { paddingTop: 40 } : { paddingTop: 0 }]}>
        <Text style={styles.headerTitle}>Explore</Text>
      </View>

      <View style={[styles.searchWrap, focused && styles.searchWrapFocused]}>
        <TextInput
          style={styles.searchInput}
          value={searchText}
          onChangeText={setSearchText}
          placeholder="Search by name"
          placeholderTextColor="#B0B0B0"
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          returnKeyType="search"
        />
        <IonIcon
          name="search-outline"
          size={30}
          color={Colors.black}
          style={styles.searchPrefixIcon}
        />
        {searchText.length > 0 && (
          <TouchableOpacity onPress={() => setSearchText('')} style={styles.clearBtn}>
            <Text style={styles.clearBtnText}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.controlsRow}>
        <Text style={styles.showingText}>
          Showing <Text style={styles.showingBold}>{totalCount}</Text> results
        </Text>

        <View style={styles.toggleGroup}>
          <TouchableOpacity
            style={styles.toggleBtn}
            onPress={() => setViewMode('list')}
            activeOpacity={0.5}
          >
            <View style={styles.listIcon}>
              <View style={styles.listIconImg}>
                <Image
                  source={require('../../assets/images/listView.png')}
                  style={styles.img}
                  tintColor={viewMode === 'list' ? Colors.green2 : Colors.black}
                />
              </View>
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.toggleBtn}
            onPress={() => setViewMode('grid')}
            activeOpacity={0.5}
          >
            <View style={styles.gridIcon}>
              <View style={styles.gridIconRow}>
                <View style={[styles.gridDot, viewMode === 'grid' && styles.gridDotOn]} />
                <View style={[styles.gridDot, viewMode === 'grid' && styles.gridDotOn]} />
              </View>
              <View style={styles.gridIconRow}>
                <View style={[styles.gridDot, viewMode === 'grid' && styles.gridDotOn]} />
                <View style={[styles.gridDot, viewMode === 'grid' && styles.gridDotOn]} />
              </View>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {error && (
        <View style={styles.errorBanner}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {!loading && totalCount === 0 ? (
        <View style={styles.emptyWrap}>
          <Text style={styles.emptyIcon}>🔍</Text>
          <Text style={styles.emptyTitle}>No results found</Text>
          <Text style={styles.emptySub}>
            {searchText ? 'Try a different keyword' : 'No products available'}
          </Text>
        </View>
      ) : (
        <SectionList
          sections={sections}
          keyExtractor={(item, index) =>
            item._gridSentinel ? `sentinel-${index}` : item.id
          }
          stickySectionHeadersEnabled={false}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => fetchProducts(true)}
              tintColor={Colors.yellow}
              colors={[Colors.yellow]}
            />
          }
          renderSectionHeader={({ section }) => (
            <SectionHeader title={section.title} count={section.rawData.length} />
          )}
          renderItem={renderItem}
          SectionSeparatorComponent={() => <View style={styles.sectionGap} />}
          ItemSeparatorComponent={() =>
            viewMode === 'list' ? <View style={styles.itemGap} /> : null
          }
        />
      )}
    </SafeAreaView>
  );
};

export default ProductListingScreen;