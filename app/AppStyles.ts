import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E8F5BD",
    alignItems: "center",
    padding: 10,
  },

  card: {
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    width: 340,
    marginTop: 20,
    marginBottom: 11,
    backgroundColor: "#C7EABB",
  },

   cardContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
   },

  avatar: {
    width: 70,
    height: 70,
    borderRadius: 999,
    marginRight: 12,
    borderWidth: 1,
    borderColor: "black",
  },

  boldText: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#519A66",
  },
});

export default styles;