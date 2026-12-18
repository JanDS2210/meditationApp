import { StyleSheet } from "react-native";

import { COLORS, FONT, SIZES } from "../../constants/theme";

const styles = StyleSheet.create({
  container: {
    marginVertical: SIZES.medium,
    justifyContent: "center",
    alignItems: "flex-start",
  },

  headText: {
    fontSize: SIZES.large,
    color: COLORS.primary,
    fontFamily: FONT.bold,
    marginBottom: SIZES.small,
  },

  contentBox: {
    width: "100%",
    padding: SIZES.medium,
    backgroundColor: COLORS.white,
    borderRadius: SIZES.medium,
  },

  contextText: {
    fontSize: SIZES.medium,
    color: COLORS.gray,
    fontFamily: FONT.regular,
    textAlign: "justify",
    lineHeight: 24,
  },
});

export default styles;
