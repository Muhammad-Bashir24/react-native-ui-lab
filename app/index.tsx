import { View, Text } from "react-native";

export default function HomeScreen() {
    return (
        <View className="flex-1 items-center justify-center bg-white">
            <Text className="text-2xl font-bold text-black">
                Welcome to React Native UI Lab
            </Text>
            <Text className="mt-2 text-gray-500">
                Building beautiful mobile experiences.
            </Text>
        </View>
    );
}