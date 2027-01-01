import { router, useLocalSearchParams } from "expo-router";
import type { ComponentRef } from "react";
import { useEffect, useRef, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import {
    BackButton,
    PrimaryButton,
    WhiteScreen,
    colors,
} from "../../components/moniva/MonivaUI";

export default function OtpVerificationScreen() {
    const params = useLocalSearchParams<{ email?: string }>();
    const email = typeof params.email === "string" && params.email ? params.email : "bashir@email.com";
    const [code, setCode] = useState("482916");
    const [secondsLeft, setSecondsLeft] = useState(45);
    const inputRef = useRef<ComponentRef<typeof TextInput>>(null);

    useEffect(() => {
        const timer = setInterval(() => setSecondsLeft((seconds) => Math.max(0, seconds - 1)), 1000);
        return () => clearInterval(timer);
    }, []);

    const resendCode = () => {
        setSecondsLeft(45);
        setCode("");
        inputRef.current?.focus();
    };

    return (
        <WhiteScreen>
            <BackButton onPress={() => router.back()} />
            <View style={styles.iconArea}>
                <View style={styles.iconCircle}>
                    <View style={styles.envelope}>
                        <View style={styles.envelopeFoldLeft} />
                        <View style={styles.envelopeFoldRight} />
                    </View>
                    <View style={styles.verifiedBadge}>
                        <Text style={styles.verifiedCheck}>✓</Text>
                    </View>
                </View>
            </View>
            <Text style={styles.title}>Verify Your Email</Text>
            <Text style={styles.subtitle}>
                Enter the 6-digit code sent to <Text style={styles.email}>{email}</Text>
            </Text>

            <Pressable accessibilityLabel="Enter verification code" onPress={() => inputRef.current?.focus()} style={styles.codeWrap}>
                <View style={styles.codeRow}>
                    {Array.from({ length: 6 }, (_, index) => (
                        <View key={index} style={styles.codeCell}>
                            <Text style={styles.codeDigit}>{code[index] ?? ""}</Text>
                        </View>
                    ))}
                </View>
                <TextInput
                    ref={inputRef}
                    accessibilityLabel="Verification code"
                    value={code}
                    onChangeText={(value) => setCode(value.replace(/\D/g, "").slice(0, 6))}
                    keyboardType="number-pad"
                    maxLength={6}
                    caretHidden
                    style={styles.hiddenInput}
                />
            </Pressable>

            <View style={styles.timerRow}>
                <Text style={styles.timerLabel}>{secondsLeft > 0 ? "Resend code in  " : "You can resend the code  "}</Text>
                {secondsLeft > 0 ? (
                    <Text style={styles.timerValue}>00:{String(secondsLeft).padStart(2, "0")}</Text>
                ) : (
                    <Pressable accessibilityRole="link" onPress={resendCode}>
                        <Text style={styles.timerValue}>Resend</Text>
                    </Pressable>
                )}
            </View>

            <View style={styles.verifyButton}>
                <PrimaryButton label="Verify" onPress={() => router.navigate("/moniva/passcode")} />
            </View>
            <View style={styles.resendRow}>
                <Text style={styles.resendHint}>Didn&apos;t receive code? </Text>
                <Pressable accessibilityRole="link" onPress={resendCode}>
                    <Text style={styles.resendLink}>Resend</Text>
                </Pressable>
            </View>
        </WhiteScreen>
    );
}

const styles = StyleSheet.create({
    iconArea: { alignItems: "center", marginTop: 41, marginBottom: 17 },
    iconCircle: {
        width: 96,
        height: 96,
        borderRadius: 48,
        backgroundColor: colors.tint,
        alignItems: "center",
        justifyContent: "center",
    },
    envelope: {
        width: 56,
        height: 40,
        borderRadius: 9,
        backgroundColor: "#45D987",
        overflow: "hidden",
    },
    envelopeFoldLeft: {
        position: "absolute",
        top: -17,
        left: 3,
        width: 38,
        height: 38,
        borderBottomWidth: 2,
        borderColor: colors.white,
        transform: [{ rotate: "34deg" }],
    },
    envelopeFoldRight: {
        position: "absolute",
        top: -17,
        right: 3,
        width: 38,
        height: 38,
        borderBottomWidth: 2,
        borderColor: colors.white,
        transform: [{ rotate: "-34deg" }],
    },
    verifiedBadge: {
        position: "absolute",
        right: 12,
        bottom: 19,
        width: 23,
        height: 23,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: colors.white,
        backgroundColor: colors.primary,
        alignItems: "center",
        justifyContent: "center",
    },
    verifiedCheck: { color: colors.white, fontSize: 13, lineHeight: 15, fontWeight: "700" },
    title: { color: colors.ink, fontSize: 26, lineHeight: 32, textAlign: "center", fontWeight: "700", letterSpacing: -0.3 },
    subtitle: { color: colors.muted, fontSize: 14, textAlign: "center", marginTop: 7 },
    email: { color: colors.ink },
    codeWrap: { marginTop: 32 },
    codeRow: { flexDirection: "row", justifyContent: "space-between", gap: 8 },
    codeCell: {
        flex: 1,
        height: 48,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: colors.outline,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: colors.white,
    },
    codeDigit: { color: colors.ink, fontSize: 20, fontWeight: "600" },
    hiddenInput: { position: "absolute", width: 1, height: 1, opacity: 0 },
    timerRow: { flexDirection: "row", justifyContent: "center", marginTop: 25 },
    timerLabel: { color: colors.muted, fontSize: 13 },
    timerValue: { color: colors.primary, fontSize: 13, fontWeight: "600", fontVariant: ["tabular-nums"] },
    verifyButton: { marginTop: 24 },
    resendRow: { flexDirection: "row", justifyContent: "center", marginTop: 25 },
    resendHint: { color: colors.muted, fontSize: 13 },
    resendLink: { color: colors.primary, fontSize: 13, fontWeight: "600" },
});