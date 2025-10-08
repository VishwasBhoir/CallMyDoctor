// app/_layout.js
import { Stack } from "expo-router";
import { Image, View, Text } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
        <Stack
          screenOptions={{
            headerTitle: () => (
              <View style={{  }}>
                <Text style={{ fontSize: 20, fontWeight: "bold", color: "#333" }}>
                  Call My Doctor
                </Text>
              </View>
            ),
            headerStyle: { backgroundColor: "#fff" },
            headerShadowVisible: false, // removes bottom border
          }}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
