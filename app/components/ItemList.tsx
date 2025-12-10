import type { Product as ProductType } from "./MockData";

import React from "react";

import { TouchableOpacity, View, Image, Text, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { theme } from "./Colors";

type ProductCardProps =
{
	product: ProductType,
	index: string | number,
	togglePizzaSize: (productId: ProductType) => void
};

const ProductCard = ({ product, togglePizzaSize }: ProductCardProps) =>
{
	return (
		<TouchableOpacity style={styles.productWrapper}>
			<LinearGradient colors={["#1b1D23", "#111217"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.cardGradient}>
				<View style={styles.productCard}>
					<View style={styles.photoWrapper}>
						<Image source={product.image} style={styles.productPhoto}/>
						{
							product.featured &&
							(
								<View style={styles.featureLabel}>
									<Text style={styles.labelText}>FEATURED</Text>
								</View>
							)
						}
						{
							!product.featured &&
							(
								<View style={[styles.featureLabel, styles.popularLabel]}>
									<Text style={styles.labelText}>POPULAR</Text>
								</View>
							)
						}
					</View>

					<View style={styles.productInfo}>
						<Text style={styles.productName}>{product.name}</Text>
						<View style={styles.priceRow}>
							<Text style={styles.priceValue}>{product.activeSize === 32 ? product.currentPrice : product.largePrice}</Text>

							<TouchableOpacity onPress={() => {}} style={styles.buyButton}>
								<Text style={styles.buyButtonLabel}>Add</Text>
							</TouchableOpacity>
						</View>
					

						<View style={styles.dimensionPicker}>
							<TouchableOpacity onPress={() => togglePizzaSize(product)} style={[styles.dimensionChoice, product.activeSize === 32 ? styles.choiceActive : null ]}>
								{
									product.activeSize === 32 ?
									(<Image source={require("../../assets/images/icon-diameter.png")} style={styles.dimensionIcon}/>)
									:
									(<Image source={require("../../assets/images/icons-diameter.png")} style={styles.dimensionIcon}/>)
								}
								<Text style={[styles.dimensionLabel, product.activeSize === 32 ? styles.labelActive : null]}>32 cm</Text>
							</TouchableOpacity>

							<TouchableOpacity onPress={() => togglePizzaSize(product)} style={[styles.dimensionChoice, product.activeSize === 42 ? styles.choiceActive : null ]}>
								{
									product.activeSize === 42 ?
									(<Image source={require("../../assets/images/icon-diameter.png")} style={styles.dimensionIcon}/>)
									:
									(<Image source={require("../../assets/images/icons-diameter.png")} style={styles.dimensionIcon}/>)
								}
								<Text style={[styles.dimensionLabel, product.activeSize === 42 ? styles.labelActive : null]}>42 cm</Text>
							</TouchableOpacity>
						</View>

						<Text style={styles.productName2}>{product.name}</Text>
						<Text style={styles.productDescription}>{product.info?.slice(0, 60).concat("...")}</Text>
						<Text style={styles.weightInfo}>{product.activeSize === 32 ? product.smallWeight : product.largeWeight}</Text>
					</View>

					<View style={styles.favoriteIconWrapper}>
						<TouchableOpacity>
							<Image style={styles.favoriteIcon} source={require("../../assets/images/pizzaScreen/icon-like.png")}/>
						</TouchableOpacity>
					</View>
				</View>
			</LinearGradient>
		</TouchableOpacity>
	);
}

const styles = StyleSheet.create
(
	{
		productWrapper:
		{
			marginBottom: 16
		},
		cardGradient:
		{
			marginHorizontal: 14,
			borderRadius: 16,
			padding: 1
		},
		productCard:
		{
			backgroundColor: theme.surfaceColor,
			padding: 12,
			gap: 12,
			minHeight: 120,
			flexDirection: "row",
			alignItems: "center",
			borderRadius: 14,
			borderWidth: 1,
			borderColor: theme.borderDark,
		},
		photoWrapper:
		{
			width: 110,
			justifyContent: "center",
			alignItems: "center",
		},
		productPhoto:
		{
			width: 110,
			height: 110,
			resizeMode: "cover",
			borderRadius: 12
		},
		featureLabel:
		{
			position: "absolute",
			top: 6,
			left: 6,
			backgroundColor: theme.accentRed,
			paddingHorizontal: 12,
			paddingVertical: 4,
			borderRadius: 10
		},
		popularLabel:
		{
			backgroundColor: theme.accentGreen
		},
		labelText:
		{
			color: theme.pureWhite,
			fontWeight: "700",
			fontSize: 11
		},
		productInfo:
		{
			width: "80%",
			justifyContent: "center",
		},
		productName:
		{
			color: theme.highlightText,
			fontSize: 18,
			fontWeight: "700",
			marginBottom: 8
		},
		priceValue:
		{
			color: theme.pureWhite,
			fontSize: 18,
			fontWeight: "700"
		},
		priceRow:
		{
			flexDirection: "row",
			alignItems: "center",
			marginBottom: 8,
			gap: 16
		},
		dimensionLabel:
		{
			color: theme.pureWhite,
			fontSize: 14,
			fontWeight: "600"
		},
		buyButton:
		{
			borderWidth: 2,
			borderColor: theme.accentRed,
			paddingHorizontal: 12,
			paddingVertical: 10,
			borderRadius: 12
		},
		buyButtonLabel:
		{
			color: theme.pureWhite,
			fontWeight: "700"
		},
		dimensionPicker:
		{
			flexDirection: "row",
			gap: 12,
			marginBottom: 8
		},
		dimensionChoice:
		{
			borderWidth: 0.5,
			borderColor: theme.edgeBorder,
			paddingHorizontal: 8,
			paddingVertical: 8,
			borderRadius: 6,
			flexDirection: "row",
			alignItems: "center",
			gap: 6
		},
		choiceActive:
		{
			borderWidth: 2,
			backgroundColor: theme.accentGreen
		},
		labelActive:
		{
			color: theme.pureBlack
		},
		dimensionIcon:
		{
			width: 24,
			height: 24,
			resizeMode: "contain"
		},
		productName2:
		{
			color: theme.highlightText,
			fontSize: 16,
			fontWeight: "700",
			marginBottom: 8
		},
		productDescription:
		{
			width: "60%",
			color: theme.pureWhite,
			fontSize: 12,
			marginBottom: 8
		},
		weightInfo:
		{
			color: theme.mutedText,
			fontSize: 12
		},
		favoriteIconWrapper:
		{
			position: "absolute",
			top: 12,
			right: 12
		},
		favoriteIcon:
		{
			width: 24,
			height: 24,
			resizeMode: "contain"
		}
	}
);

export default ProductCard;