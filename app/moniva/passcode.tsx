import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { WhiteScreen, colors } from "../../components/moniva/MonivaUI";

export default function PasscodeScreen() {
    const [passcode, setPasscode] = useState("");

    useEffect(() => {
        if (passcode.length !== 4) return;
        Alert.alert("Passcode created", "Your Moniva account is ready to use.", [
            { text: "Continue", onPress: () => router.replace("/moniva/sign-in") },
        ]);
    }, [passcode]);

    const addDigit = (digit: string) => {
        setPasscode((current) => (current.length < 4 ? `${current}${digit}` : current));
    };

    const deleteDigit = () => setPasscode((current) => current.slice(0, -1));

    return (
        <WhiteScreen>
            <View style={styles.content}>
                <View style={styles.intro}>
                    <Ionicons name="lock-closed-outline" size={43} color={colors.primaryDark} />
                    <Text style={styles.title}>Enter Passcode</Text>
                    <Text style={styles.subtitle}>Enter your 4-digit passcode{"\n"}to continue</Text>
                    <View style={styles.digitsRow}>
                        {Array.from({ length: 4 }, (_, index) => (
                            <View key={index} style={styles.digitCell}>
                                <Text style={styles.digit}>{passcode[index] ?? ""}</Text>
                            </View>
                        ))}
                    </View>
                </View>

                <View style={styles.keypad}>
                    {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "delete"].map((key, index) => (
                        <View key={`${key}-${index}`} style={styles.keyCell}>
                            {key ? (
                                <Pressable
                                    accessibilityRole="button"
                                    accessibilityLabel={key === "delete" ? "Delete last digit" : key}
                                    onPress={() => (key === "delete" ? deleteDigit() : addDigit(key))}
                                    style={({ pressed }) => [styles.keyButton, pressed && styles.keyPressed]}
                                >
                                    {key === "delete" ? (
                                        <Ionicons name="backspace-outline" size={21} color={colors.ink} />
                                    ) : (
                                        <Text style={styles.keyText}>{key}</Text>
                                    )}
                                </Pressable>
                            ) : null}
                        </View>
                    ))}
                </View>
            </View>
        </WhiteScreen>
    );
}

const styles = StyleSheet.create({
    content: { flex: 1, justifyContent: "space-between", paddingBottom: 4 },
    intro: { alignItems: "center", paddingTop: 114 },
    title: { color: colors.ink, fontSize: 26, lineHeight: 32, fontWeight: "700", letterSpacing: -0.3, marginTop: 32 },
    subtitle: { color: colors.muted, fontSize: 14, lineHeight: 20, textAlign: "center", marginTop: 7 },
    digitsRow: { flexDirection: "row", gap: 12, marginTop: 27 },
    digitCell: {
        width: 48,
        height: 48,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: colors.outline,
        alignItems: "center",
        justifyContent: "center",
    },
    digit: { color: colors.ink, fontSize: 19, fontWeight: "600" },
    keypad: { flexDirection: "row", flexWrap: "wrap", rowGap: 16, paddingHorizontal: 10 },
    keyCell: { width: "33.333%", alignItems: "center", justifyContent: "center" },
    keyButton: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: colors.surfaceSecondary,
        alignItems: "center",
        justifyContent: "center",
    },
    keyPressed: { backgroundColor: colors.tint },
    keyText: { color: colors.ink, fontSize: 23, fontWeight: "600" },
});