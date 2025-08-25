import { Text, View } from "react-native";

export default function Index() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#FFFFFF" }}>
      <Text style={{ fontSize: 24, fontWeight: "bold", color: "#111111" }}>ARQVE</Text>
      <Text style={{ fontSize: 16, color: "#6B6B6B", marginTop: 8 }}>Testing Index</Text>
    </View>
  );
}