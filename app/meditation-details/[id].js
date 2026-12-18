import { Stack, useGlobalSearchParams } from "expo-router";
import { useCallback, useState } from "react";

import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
  RefreshControl,
  Share,
  Alert,
  StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";

import ScreenHeaderBtn from "../../components/ScreenHeaderBtn";
import { COLORS, FONT, SIZES } from "../../constants/theme";
import useFetch from "../../hook/useFetch";
import MeditationTopDisplay from "../../components/MeditationTopDisplay/MeditationTopDisplay";
import About from "../../components/about/About";
import Footer from "../../components/footer/Footer";
import Tabs from "../../components/tabs/Tabs";

// Available tabs
const tabs = ["About", "Instructions"];

// Main component
const MeditationDetails = () => {
  const params = useGlobalSearchParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;

  // Fetch local meditation data
  const { isLoading, error, refetch, getItemById } = useFetch();

  // Find the selected meditation
  const meditationItem = id ? getItemById(parseInt(id, 10)) : null;

  // State variables
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const [refreshing, setRefreshing] = useState(false);

  // Pull-to-refresh functionality
  const onRefresh = useCallback(async () => {
    setRefreshing(true);

    try {
      await refetch();
    } catch (error) {
      console.log("Error refreshing meditation:", error);
    } finally {
      setRefreshing(false);
    }
  }, [refetch]);

  // Share functionality
  const onShare = async () => {
    if (!meditationItem) return;

    try {
      await Share.share({
        message: `Check out this meditation: ${meditationItem.title} (${meditationItem.duration})`,
      });
    } catch (error) {
      Alert.alert("Sharing error", error.message);
    }
  };

  // Display content based on the selected tab
  const displayTabContent = () => {
    if (activeTab === "About") {
      return (
        <About
          title={meditationItem.title}
          info={meditationItem.description ?? "No data provided"}
        />
      );
    }

    if (activeTab === "Instructions") {
      const instructions = Array.isArray(meditationItem.instructions)
        ? meditationItem.instructions
        : ["N/A"];

      return (
        <View style={styles.specificsContainer}>
          <Text style={styles.specificsTitle}>Instructions:</Text>

          <View style={styles.pointsContainer}>
            {instructions.map((item, index) => (
              <View style={styles.pointWrapper} key={index}>
                <View style={styles.pointDot} />
                <Text style={styles.pointText}>{item}</Text>
              </View>
            ))}
          </View>
        </View>
      );
    }

    return null;
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      <ScreenHeaderBtn detailPage={true} handleShare={onShare} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {isLoading ? (
          <ActivityIndicator
            size="large"
            color={COLORS.primary}
            style={styles.loader}
          />
        ) : error ? (
          <Text style={styles.message}>Something went wrong.</Text>
        ) : !meditationItem ? (
          <Text style={styles.message}>No data available.</Text>
        ) : (
          <View style={styles.content}>
            <MeditationTopDisplay
              meditationImage={meditationItem.image}
              meditationTitle={meditationItem.title}
              duration={meditationItem.duration}
              target={meditationItem.target}
            />

            <Tabs
              tabs={tabs}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
            />

            {displayTabContent()}
          </View>
        )}
      </ScrollView>

      {meditationItem && <Footer data={meditationItem} />}
    </SafeAreaView>
  );
};

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.lightWhite,
  },

  content: {
    padding: SIZES.medium,
    paddingBottom: 100,
  },

  loader: {
    marginTop: 40,
  },

  message: {
    textAlign: "center",
    marginTop: 30,
    fontSize: SIZES.medium,
    color: COLORS.gray,
  },

  topContainer: {
    alignItems: "center",
    marginBottom: SIZES.large,
  },

  meditationImage: {
    width: "100%",
    height: 220,
    borderRadius: SIZES.medium,
    resizeMode: "cover",
  },

  meditationTitle: {
    fontFamily: FONT.bold,
    fontSize: SIZES.xLarge,
    color: COLORS.primary,
    marginTop: SIZES.medium,
    textAlign: "center",
  },

  meditationInfo: {
    fontFamily: FONT.regular,
    fontSize: SIZES.medium,
    color: COLORS.gray,
    marginTop: SIZES.small,
  },

  tabsContainer: {
    flexDirection: "row",
    marginTop: SIZES.medium,
    marginBottom: SIZES.medium,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray2,
  },

  tabButton: {
    flex: 1,
    alignItems: "center",
    paddingVertical: SIZES.medium,
  },

  activeTabButton: {
    borderBottomWidth: 3,
    borderBottomColor: COLORS.primary,
  },

  tabText: {
    fontFamily: FONT.medium,
    fontSize: SIZES.medium,
    color: COLORS.gray,
  },

  activeTabText: {
    color: COLORS.primary,
    fontFamily: FONT.bold,
  },

  aboutContainer: {
    paddingVertical: SIZES.medium,
  },

  aboutTitle: {
    fontFamily: FONT.bold,
    fontSize: SIZES.large,
    color: COLORS.primary,
    marginBottom: SIZES.small,
  },

  aboutText: {
    fontFamily: FONT.regular,
    fontSize: SIZES.medium,
    color: COLORS.gray,
    lineHeight: 24,
  },

  specificsContainer: {
    padding: SIZES.medium,
  },

  specificsTitle: {
    fontSize: SIZES.large,
    fontFamily: FONT.bold,
    color: COLORS.primary,
    marginBottom: SIZES.small,
  },

  pointsContainer: {
    marginTop: SIZES.small,
  },

  pointWrapper: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: SIZES.small,
  },

  pointDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.primary,
    marginRight: SIZES.small,
    marginTop: 8,
  },

  pointText: {
    flex: 1,
    fontFamily: FONT.regular,
    fontSize: SIZES.medium,
    color: COLORS.gray,
    lineHeight: 23,
  },

  footer: {
    padding: SIZES.medium,
    backgroundColor: COLORS.white,
    alignItems: "center",
  },

  footerText: {
    fontFamily: FONT.medium,
    fontSize: SIZES.medium,
    color: COLORS.primary,
  },
});

export default MeditationDetails;
