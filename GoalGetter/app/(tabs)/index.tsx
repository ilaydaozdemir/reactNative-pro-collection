import useTheme from "@/hooks/useTheme";
import { Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  const { toggleDarkMode } = useTheme();
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>hello.</Text>
      <TouchableOpacity onPress={toggleDarkMode}>
        <Text>toogle the mode</Text>
      </TouchableOpacity>
    </View>
  );
}
