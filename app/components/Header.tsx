import React, { useState, useRef } from "react";
import { StyleSheet, View, Text, Image, TextInput, TouchableOpacity, ScrollView } from "react-native";

import { theme } from "./Colors";

type NavigationBarProps=
{
    onSearch:(text: string) => void
};

const menuCategories=["Pizza", "Rolls", "Sandwiches","Specials", "Combos", "Deals"];

const NavigationBar=({onSearch}:NavigationBarProps) =>
{
    const [queryText, setQueryText]= useState("")
    const [showSearchBar, setShowSearchBar]= useState(false)
    const [selectedCategory, setSelectedCategory]= useState("Pizza")
    
    const searchInputRef = useRef<TextInput>(null);

    const performSearch = (text: string) =>
    {
        setQueryText(text);
        onSearch(text);
    }
    const toggleSearchVisibility = () =>
    {
        const nextState = !showSearchBar;
        setShowSearchBar(nextState);

        if (nextState) { setTimeout(() => { searchInputRef.current?.focus(); }, 50); }
        else { setQueryText(""); onSearch(""); }
    }

    return(
        <View style={styles.wrapper}>
            <View style={styles.content}>
                <View style={styles.headerRow}>
                    <View style={styles.brandContainer}>
                        <Text style={styles.brandName}>VELOCE</Text>
                        <Text style={styles.brandSlogan}>Gourmet Bistro</Text>
                    </View>

                    <View style={styles.iconGroup}>
                        <TouchableOpacity onPress={toggleSearchVisibility}>
                            <Image source={require("../../assets/images/header/icon-search.png")} style={styles.icon}/>
                        </TouchableOpacity>

                        <TouchableOpacity>
                            <Image source={require("../../assets/images/header/icon-like.png")} style={styles.icon}/>
                        </TouchableOpacity>

                        <TouchableOpacity>
                            <Image source={require("../../assets/images/homeScreen/icon-basket.png")} style={styles.icon}/>
                        </TouchableOpacity>
                    </View>
                </View>

                {
                    showSearchBar &&
                    (
                        <View style={styles.searchContainer}>
                            <Image source={require("../../assets/images/header/icon-search.png")} style={styles.searchIconSmall}/>

                            <TextInput
                                ref={searchInputRef} value={queryText}
                                placeholder="Find your favorite dishes, beverages..." placeholderTextColor={theme.mutedText}
                                onChangeText={performSearch}
                                style={styles.searchField}
                            />
                        </View>
                    )
                }

                <View style={styles.categorySection}>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.categoryScroll}
                    >
                        {
                            menuCategories.map
                            (
                                (category) =>
                                (
                                    <TouchableOpacity key={category} onPress={() => setSelectedCategory(category)}>
                                        <View style={[styles.categoryTab, selectedCategory === category && styles.categoryTabActive]}>
                                            <Text style={[styles.categoryLabel, selectedCategory === category && styles.categoryLabelActive]}>
                                                {category}
                                            </Text>
                                        </View>
                                    </TouchableOpacity>
                                )
                            )
                        }
                    </ScrollView>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create
(
    {
        wrapper:
        {
            marginHorizontal: -16,
            paddingHorizontal: 16
        },
        content:
        {
            paddingVertical: 12,
            gap: 12
        },
        headerRow:
        {
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center"
        },
        brandContainer:
        {
            gap: 2
        },
        brandName:
        {
            color: theme.highlightText,
            fontWeight: "900",
            fontSize: 18,
            letterSpacing: 0.5
        },
        brandSlogan:
        {
            color: theme.mutedText,
            fontSize: 12
        },
        iconGroup:
        {
            flexDirection: "row",
            gap: 12
        },
        icon:
        {
            width: 22,
            height: 22,
            tintColor: theme.highlightText
        },
        searchContainer:
        {
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: theme.cardBg,
            borderRadius: 22,
            borderWidth: 1,
            borderColor: theme.edgeBorder,
            paddingHorizontal: 12,
            paddingVertical: 10,
            gap: 10
        },
        searchIconSmall:
        {
            width: 18,
            height: 18,
            tintColor: theme.mutedText
        },
        searchField:
        {
            flex: 1,
            color: theme.highlightText,
            fontSize: 15
        },
        categorySection:
        {
            marginHorizontal: 0,
            paddingHorizontal: 0
        },
        categoryScroll:
        {
            gap: 10,
            marginTop: 6,
            paddingRight: 24
        },
        categoryTab:
        {
            backgroundColor: theme.buttonBase,
            paddingHorizontal: 14,
            paddingVertical: 8,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: theme.edgeBorder
        },
        categoryTabActive:
        {
            backgroundColor: theme.pureWhite,
            borderColor: theme.pureWhite
        },
        categoryLabel:
        {
            color: theme.primaryText,
            fontWeight: "700"
        },
        categoryLabelActive:
        {
            color: theme.pureBlack
        }
    }
);

export default NavigationBar;