import React from "react";

import { TouchableOpacity, FlatList, Text, View } from "react-native";

import styles from "./Tabs.style";
import { SIZES } from "../../constants/theme";

// Individual tab button
function TabButton({ name, activeTab, onHandleSearchType }) {
  return (
    <TouchableOpacity
      style={styles.btn(name, activeTab)}
      onPress={onHandleSearchType}
    >
      <Text style={styles.btnText(name, activeTab)}>{name}</Text>
    </TouchableOpacity>
  );
}

// Tabs component
const Tabs = ({ tabs, activeTab, setActiveTab }) => {
  return (
    <View style={styles.container}>
      <FlatList
        data={tabs}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <TabButton
            name={item}
            activeTab={activeTab}
            onHandleSearchType={() => setActiveTab(item)}
          />
        )}
        contentContainerStyle={{
          columnGap: SIZES.small / 2,
        }}
        keyExtractor={(item) => item}
      />
    </View>
  );
};

export default Tabs;
