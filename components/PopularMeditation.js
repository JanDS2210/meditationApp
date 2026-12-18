import { useState } from "react";
import { useRouter } from "expo-router";

import {
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from "react-native";

import { COLORS, FONT, SHADOWS, SIZES } from "../constants/theme";

import useFetch from "../hook/useFetch";

const PopularMeditation = () => {
  const router = useRouter();

  const { data, isLoading, error } = useFetch("search", {
    query: "meditation",
    num_pages: "1",
  });

  const [selectedMeditation, setSelectedMeditation] = useState(null);

  // Navigate to the selected meditation details
  const handleCardPress = (item) => {
    if (!item?.id) return;

    setSelectedMeditation(item.id);
    router.push(`/meditation-details/${item.id}`);
  };

  // Render each meditation card
  const renderMeditationCard = ({ item }) => {
    const isSelected = selectedMeditation === item.id;

    return (
      <TouchableOpacity
        style={[
          styles.card,
          {
            backgroundColor: isSelected ? COLORS.primary : COLORS.white,
          },
        ]}
        onPress={() => handleCardPress(item)}
        activeOpacity={0.8}
      >
        <View style={styles.logoContainer}>
          {item?.image ? (
            <Image
              source={{ uri: item.image }}
              resizeMode="cover"
              style={styles.logoImage}
            />
          ) : (
            <View style={styles.imagePlaceholder}>
              <Text style={styles.placeholderText}>No image</Text>
            </View>
          )}
        </View>

        <View style={styles.tabsContainer}>
          <Text style={styles.companyName} numberOfLines={1}>
            {item?.target || "Meditation"}
          </Text>
        </View>

        <View style={styles.infoContainer}>
          <Text
            style={[
              styles.meditationName,
              {
                color: isSelected ? COLORS.white : COLORS.primary,
              },
            ]}
            numberOfLines={1}
          >
            {item?.title || "Untitled meditation"}
          </Text>

          <View style={styles.infoWrapper}>
            <Text
              style={[
                styles.publisher,
                {
                  color: isSelected ? COLORS.white : COLORS.primary,
                },
              ]}
              numberOfLines={2}
            >
              {item?.shortDescription || "Discover a moment of calm."}
            </Text>
          </View>
        </View>

        <Text style={styles.location}>
          {item?.duration || "Duration not available"}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <>
      <View style={styles.sectionContainer} testID="popularContainer">
        {/* Section header */}
        <View style={styles.header} testID="popularHeader">
          <Text style={styles.headerTitle}>Popular Meditations</Text>

          <TouchableOpacity onPress={() => console.log("See all meditations")}>
            <Text style={styles.headerBtn}>See all</Text>
          </TouchableOpacity>
        </View>

        {/* Meditation cards */}
        <View style={styles.cardsContainer}>
          {isLoading ? (
            <ActivityIndicator size="large" color={COLORS.primary} />
          ) : error ? (
            <Text style={styles.errorText}>Something went wrong.</Text>
          ) : data && data.length > 0 ? (
            <FlatList
              data={data}
              keyExtractor={(item, index) =>
                item.id?.toString() || index.toString()
              }
              renderItem={renderMeditationCard}
              contentContainerStyle={{
                columnGap: SIZES.medium,
                paddingBottom: SIZES.medium,
              }}
              horizontal
              showsHorizontalScrollIndicator={true}
            />
          ) : (
            <Text style={styles.errorText}>No meditations found.</Text>
          )}
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  sectionContainer: {
    width: "100%",
    marginTop: SIZES.xLarge,
  },

  card: {
    width: 270,
    padding: SIZES.large,
    marginVertical: SIZES.small,
    borderRadius: SIZES.medium,
    justifyContent: "space-between",
    ...SHADOWS.medium,
    shadowColor: COLORS.gray,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  headerTitle: {
    fontSize: SIZES.large,
    fontFamily: FONT.medium,
    color: COLORS.primary,
  },

  headerBtn: {
    fontSize: SIZES.medium,
    fontFamily: FONT.medium,
    color: COLORS.gray,
  },

  cardsContainer: {
    marginTop: SIZES.medium,
    minHeight: 180,
  },

  logoContainer: {
    width: "100%",
    height: 140,
    borderRadius: SIZES.medium,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },

  logoImage: {
    width: "100%",
    height: "100%",
    borderRadius: SIZES.medium,
  },

  imagePlaceholder: {
    width: "100%",
    height: "100%",
    backgroundColor: COLORS.gray2,
    justifyContent: "center",
    alignItems: "center",
  },

  placeholderText: {
    color: COLORS.gray,
    fontFamily: FONT.regular,
  },

  tabsContainer: {
    paddingVertical: SIZES.small / 2,
    paddingHorizontal: SIZES.small,
    marginTop: SIZES.medium,
    width: "100%",
  },

  companyName: {
    fontSize: SIZES.small,
    fontFamily: FONT.regular,
    color: COLORS.gray,
    paddingVertical: SIZES.small / 2,
    paddingHorizontal: SIZES.small,
    borderRadius: SIZES.medium,
    borderWidth: 1,
    borderColor: COLORS.gray2,
  },

  infoContainer: {
    marginTop: SIZES.medium,
  },

  meditationName: {
    fontSize: SIZES.large,
    fontFamily: FONT.medium,
  },

  infoWrapper: {
    flexDirection: "row",
    marginTop: 5,
    justifyContent: "flex-start",
    alignItems: "center",
  },

  publisher: {
    fontSize: SIZES.medium - 2,
    fontFamily: FONT.regular,
  },

  location: {
    fontSize: SIZES.medium - 2,
    fontFamily: FONT.regular,
    color: COLORS.gray,
    marginTop: SIZES.small,
  },

  errorText: {
    color: COLORS.gray,
    fontFamily: FONT.regular,
    marginTop: SIZES.medium,
  },
});

export default PopularMeditation;
