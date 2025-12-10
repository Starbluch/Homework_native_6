import { productsData } from "../components/MockData";
import type { Product as ProductType } from "../components/MockData";

import { useState } from "react";

import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { useAnimatedScrollHandler, useSharedValue, useAnimatedStyle, interpolate } from "react-native-reanimated";

import NavigationBar from "../components/Header";
import ProductCard from "../components/ItemList";

import { theme } from "../components/Colors";

export default function MainScreen()
{
  const [displayedProducts, setDisplayedProducts] = useState(productsData);
  
  const scrollPosition = useSharedValue(0);
  
  const handleScroll = useAnimatedScrollHandler
  (
    {
      onScroll: (event) =>
      {
        scrollPosition.value = event.contentOffset.y;
      }
    }
  );
  const headerAnimation = useAnimatedStyle
  (
    () =>
    {
      return {
        paddingTop: interpolate(scrollPosition.value, [0, 100], [0, 30]),
        marginBottom: interpolate(scrollPosition.value, [0, 100], [0, -100]),
        opacity: interpolate(scrollPosition.value, [0, 50], [1, 0]),
        transform:
        [
          {
            translateY: interpolate(scrollPosition.value, [0, 100], [0, -30])
          }
        ]
      }
    }
  );

  const handleFilter = (text: string) =>
  {
    const matchedProducts = productsData.filter((product) => (product.name.toLowerCase().includes(text.toLowerCase())));
    setDisplayedProducts(matchedProducts);
  };

  const updateProductSize = (productId: ProductType) =>
  {
    const updatedList = displayedProducts.map
    (
      (product) =>
      {
        if (product.id === productId.id)
        {
          const newDimension = product.activeSize === 32 ? 42 : 32;
          return { ...product, activeSize: newDimension };
        }
        
        return product;
      }
    );
    setDisplayedProducts(updatedList);
  }

  return (
    <LinearGradient colors={[theme.topGradient, theme.bottomGradient]} style={styles.backgroundGradient}>
      <SafeAreaView style={styles.mainContainer}>
        <Animated.View style={[headerAnimation, styles.navBarWrapper]}>
          <NavigationBar onSearch={handleFilter}/>
        </Animated.View>

        <ScrollView style={styles.productsArea}>
          {
            displayedProducts.map((product, idx) => (<ProductCard key={idx} index={idx} product={product} togglePizzaSize={updateProductSize}/>))
          }
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create
(
  {
    backgroundGradient:
    {
      flex: 1
    },
    mainContainer:
    {
      flex: 1
    },
    navBarWrapper:
    {
      paddingHorizontal: 16,
      paddingTop: 16
    },
    productsArea:
    {
      marginTop: 16,
    }
  }
);