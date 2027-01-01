import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { BrandMark, colors, OnboardingArtwork } from "../../components/moniva/MonivaUI";

export default function OnboardingScreen() {
    const insets = useSafeAreaInsets();

    return (
        <SafeAreaView edges={["top"]} style={styles.safeArea}>
            <StatusBar style="light" />
            <View style={styles.screen}>
                <View style={styles.intro}>
                    <View style={styles.brand}>
                        <BrandMark />
                        <Text style={styles.brandName}>Moniva</Text>
                    </View>
                    <Text style={styles.title}>
                        Take Control{"\n"}of Your <Text style={styles.highlight}>Money</Text>
                    </Text>
                    <Text style={styles.subtitle}>Send, receive, save and pay bills with ease.</Text>
                </View>

                <View style={styles.artArea}>
                    <OnboardingArtwork />
                </View>

                <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 16) }]}>
                    <Pressable
                        accessibilityRole="button"
                        onPress={() => router.navigate("/moniva/sign-up")}
                        style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
                    >
                        <Text style={styles.buttonText}>Get Started</Text>
                        <Text style={styles.arrow}>→</Text>
                    </Pressable>
                    <View style={styles.signInRow}>
                        <Text style={styles.signInHint}>Already have an account? </Text>
                        <Pressable accessibilityRole="link" onPress={() => router.navigate("/moniva/sign-in")}>
                            <Text style={styles.signInLink}>Sign In</Text>
                        </Pressable>
                    </View>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors.primary },
    screen: { flex: 1, backgroundColor: colors.primary },
    intro: { paddingHorizontal: 24, paddingTop: 16 },
    brand: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 28 },
    brandName: { color: colors.white, fontSize: 18, fontWeight: "600" },
    title: { color: colors.white, fontSize: 30, lineHeight: 36, letterSpacing: -0.5, fontWeight: "700" },
    highlight: { color: colors.mint, fontWeight: "700" },
    subtitle: { color: "#E2F2EC", fontSize: 14, marginTop: 12 },
    artArea: { flex: 1, justifyContent: "center", paddingHorizontal: 35, minHeight: 250 },
    sheet: {
        backgroundColor: colors.white,
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        paddingHorizontal: 24,
        paddingTop: 24,
    },
    primaryButton: {
        minHeight: 48,
        borderRadius: 999,
        backgroundColor: colors.primary,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
    },
    pressed: { opacity: 0.86 },
    buttonText: { color: colors.white, fontSize: 15, fontWeight: "600" },
    arrow: { position: "absolute", right: 24, color: colors.white, fontSize: 21, lineHeight: 24 },
    signInRow: { flexDirection: "row", justifyContent: "center", marginTop: 16 },
    signInHint: { color: colors.muted, fontSize: 13 },
    signInLink: { color: colors.primary, fontSize: 13, fontWeight: "600" },
});