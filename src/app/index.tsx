import { Pressable, Text, View } from "react-native";

const Index = () => (
  <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
    <Text style={{ fontWeight: "700", fontSize: 24 }}>Checkbox</Text>
    <Pressable
      accessible
      accessibilityState={{ checked: true }}
      aria-label="1"
      role="checkbox"
      style={{
        backgroundColor: "black",
        borderRadius: 8,
        height: 32,
        width: 32,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Text aria-hidden style={{ color: "white", fontSize: 24 }}>
        ✓
      </Text>
    </Pressable>
  </View>
);

export default Index;
