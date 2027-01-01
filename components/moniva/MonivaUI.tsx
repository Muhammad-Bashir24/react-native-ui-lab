import type { ReactNode } from "react";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import {
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    type TextInputProps,
    View,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

export const colors = {
    primary: "#006B4F",
    primaryDark: "#004D3A",
    mint: "#B8F4B0",
    white: "#FFFFFF",
    ink: "#101817",
    muted: "#6F7776",
    surfaceSecondary: "#F5F8F5",
    outline: "#E1E8E4",
    tint: "#E8F4EC",
};

export function WhiteScreen({ children }: { children: ReactNode }) {
    const insets = useSafeAreaInsets();
    return (
        <SafeAreaView edges={["top"]} style={uiStyles.safeArea}>
            <StatusBar style="dark" />
            <View style={[uiStyles.whiteScreen, { paddingBottom: Math.max(insets.bottom, 12) }]}>
                <View pointerEvents="none" style={uiStyles.decorations}>
                    <View style={uiStyles.largeCircle} />
                    <View style={uiStyles.smallCircle} />
                </View>
                {children}
            </View>
        </SafeAreaView>
    );
}

export function BackButton({ onPress }: { onPress: () => void }) {
    return (
        <Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={onPress} style={uiStyles.backButton}>
            <Ionicons name="arrow-back" size={21} color={colors.ink} />
        </Pressable>
    );
}

export function PrimaryButton({ label, onPress }: { label: string; onPress: () => void }) {
    return (
        <Pressable
            accessibilityRole="button"
            onPress={onPress}
            style={({ pressed }) => [uiStyles.primaryButton, pressed && uiStyles.pressed]}
        >
            <Text style={uiStyles.primaryButtonText}>{label}</Text>
        </Pressable>
    );
}

export function GoogleButton({ onPress }: { onPress: () => void }) {
    return (
        <Pressable
            accessibilityRole="button"
            onPress={onPress}
            style={({ pressed }) => [uiStyles.googleButton, pressed && uiStyles.pressed]}
        >
            <Text style={uiStyles.googleG}>G</Text>
            <Text style={uiStyles.googleLabel}>Continue with Google</Text>
        </Pressable>
    );
}

type FieldProps = Pick<
    TextInputProps,
    "value" | "onChangeText" | "placeholder" | "keyboardType" | "autoCapitalize" | "secureTextEntry" | "autoComplete"
> & {
    icon: keyof typeof Ionicons.glyphMap;
    right?: ReactNode;
    prefix?: ReactNode;
};

export function Field({ icon, right, prefix, ...inputProps }: FieldProps) {
    return (
        <View style={uiStyles.field}>
            <Ionicons name={icon} size={19} color={colors.muted} />
            {prefix}
            <TextInput
                {...inputProps}
                placeholderTextColor={colors.muted}
                style={uiStyles.input}
                selectionColor={colors.primary}
            />
            {right}
        </View>
    );
}

export function BrandMark() {
    return (
        <View accessibilityLabel="Moniva" style={uiStyles.brandMark}>
            <View style={uiStyles.brandDotBack} />
            <View style={uiStyles.brandDotFront} />
        </View>
    );
}

export function OnboardingArtwork() {
    return (
        <View style={uiStyles.artwork}>
            <View style={uiStyles.phone}>
                <View style={uiStyles.phoneNotch} />
                <View style={uiStyles.phoneLineLong} />
                <View style={uiStyles.phoneLineShort} />
                <View style={uiStyles.phonePanel}>
                    <MaterialCommunityIcons name="chart-line-variant" size={42} color={colors.primary} />
                </View>
            </View>
            <View style={uiStyles.balanceCard}>
                <Text style={uiStyles.balanceCaption}>Your Balance</Text>
                <Text style={uiStyles.balanceAmount}>₦250,000</Text>
                <View style={uiStyles.balanceGraph}>
                    <View style={[uiStyles.graphSegment, { width: "18%", transform: [{ rotate: "-22deg" }] }]} />
                    <View style={[uiStyles.graphSegment, { width: "18%", transform: [{ rotate: "18deg" }] }]} />
                    <View style={[uiStyles.graphSegment, { width: "20%", transform: [{ rotate: "-30deg" }] }]} />
                    <View style={[uiStyles.graphSegment, { width: "20%", transform: [{ rotate: "15deg" }] }]} />
                </View>
            </View>
            <View style={[uiStyles.artIcon, uiStyles.sendIcon]}>
                <Ionicons name="paper-plane" size={20} color={colors.primaryDark} />
            </View>
            <View style={[uiStyles.artIcon, uiStyles.walletIcon]}>
                <Ionicons name="wallet" size={20} color={colors.primaryDark} />
            </View>
            <View style={[uiStyles.artIcon, uiStyles.chartIcon]}>
                <Ionicons name="bar-chart" size={19} color={colors.primaryDark} />
            </View>
        </View>
    );
}

const uiStyles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors.white },
    whiteScreen: { flex: 1, backgroundColor: colors.white, paddingHorizontal: 24, position: "relative" },
    decorations: { ...StyleSheet.absoluteFill, overflow: "hidden" },
    largeCircle: {
        position: "absolute",
        width: 178,
        height: 178,
        borderRadius: 89,
        right: -42,
        top: -64,
        backgroundColor: "#E3F8E0",
        opacity: 0.9,
    },
    smallCircle: {
        position: "absolute",
        width: 96,
        height: 96,
        borderRadius: 48,
        right: 64,
        top: 16,
        backgroundColor: "#DDF7D9",
        opacity: 0.7,
    },
    backButton: { width: 32, height: 36, justifyContent: "center", zIndex: 1 },
    primaryButton: {
        minHeight: 48,
        borderRadius: 999,
        backgroundColor: colors.primary,
        alignItems: "center",
        justifyContent: "center",
    },
    primaryButtonText: { color: colors.white, fontSize: 15, fontWeight: "600" },
    pressed: { opacity: 0.84 },
    googleButton: {
        minHeight: 48,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: colors.outline,
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "row",
        gap: 12,
    },
    googleG: { color: "#4285F4", fontSize: 21, fontWeight: "700" },
    googleLabel: { color: colors.ink, fontSize: 15, fontWeight: "600" },
    field: {
        height: 48,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: colors.outline,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 16,
        gap: 12,
        backgroundColor: colors.white,
    },
    input: { flex: 1, color: colors.ink, fontSize: 14, paddingVertical: 0, minWidth: 0 },
    brandMark: { width: 30, height: 25, justifyContent: "center" },
    brandDotBack: {
        position: "absolute",
        left: 2,
        width: 18,
        height: 18,
        borderRadius: 9,
        backgroundColor: "#79D9B6",
    },
    brandDotFront: {
        position: "absolute",
        left: 11,
        width: 18,
        height: 18,
        borderRadius: 9,
        backgroundColor: colors.mint,
    },
    artwork: {
        height: 238,
        borderRadius: 26,
        backgroundColor: "#005E46",
        overflow: "hidden",
        alignItems: "center",
        justifyContent: "center",
    },
    phone: {
        width: 104,
        height: 160,
        borderRadius: 19,
        borderWidth: 4,
        borderColor: colors.primaryDark,
        backgroundColor: "#70D8AA",
        alignItems: "center",
        paddingTop: 18,
        transform: [{ rotate: "9deg" }],
    },
    phoneNotch: {
        position: "absolute",
        top: 5,
        width: 34,
        height: 6,
        borderBottomLeftRadius: 5,
        borderBottomRightRadius: 5,
        backgroundColor: colors.primaryDark,
    },
    phoneLineLong: { width: 48, height: 5, borderRadius: 4, backgroundColor: "#A4EBC6", marginTop: 9 },
    phoneLineShort: { width: 34, height: 4, borderRadius: 4, backgroundColor: "#A4EBC6", marginTop: 7 },
    phonePanel: {
        marginTop: 20,
        width: 76,
        height: 66,
        borderRadius: 11,
        backgroundColor: "#E9FFF1",
        alignItems: "center",
        justifyContent: "center",
    },
    balanceCard: {
        position: "absolute",
        left: "23%",
        top: 89,
        width: 138,
        height: 78,
        paddingHorizontal: 12,
        paddingTop: 9,
        backgroundColor: colors.white,
        borderRadius: 11,
        transform: [{ rotate: "7deg" }],
        elevation: 8,
        shadowColor: "#001F16",
        shadowOpacity: 0.2,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 5 },
    },
    balanceCaption: { fontSize: 8, color: colors.ink },
    balanceAmount: { color: colors.ink, fontSize: 13, fontWeight: "700", marginTop: 3 },
    balanceGraph: { flexDirection: "row", alignItems: "center", height: 20, marginTop: 4 },
    graphSegment: { height: 2, backgroundColor: "#43C879", marginRight: -2 },
    artIcon: {
        position: "absolute",
        width: 34,
        height: 34,
        borderRadius: 9,
        backgroundColor: colors.white,
        alignItems: "center",
        justifyContent: "center",
        elevation: 5,
        shadowColor: "#003B2A",
        shadowOpacity: 0.18,
        shadowRadius: 5,
        shadowOffset: { width: 0, height: 3 },
    },
    sendIcon: { top: 35, right: "25%", transform: [{ rotate: "10deg" }] },
    walletIcon: { right: "29%", top: 120, transform: [{ rotate: "7deg" }] },
    chartIcon: { right: "39%", bottom: 56 },
});