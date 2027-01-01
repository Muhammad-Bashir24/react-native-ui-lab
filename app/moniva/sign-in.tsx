import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import {
    BackButton,
    Field,
    GoogleButton,
    PrimaryButton,
    WhiteScreen,
    colors,
} from "../../components/moniva/MonivaUI";

export default function SignInScreen() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [remember, setRemember] = useState(true);
    const [passwordVisible, setPasswordVisible] = useState(false);

    const verifyEmail = () => {
        router.navigate({ pathname: "/moniva/otp-verification", params: { email: email || "bashir@email.com" } });
    };

    return (
        <WhiteScreen>
            <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
                <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
                    <BackButton onPress={() => router.back()} />
                    <View style={styles.heading}>
                        <Text style={styles.title}>Welcome Back 👋</Text>
                        <Text style={styles.subtitle}>Sign in to continue to Moniva</Text>
                    </View>

                    <View style={styles.form}>
                        <Field
                            icon="mail-outline"
                            placeholder="Email address"
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoComplete="email"
                        />
                        <Field
                            icon="lock-closed-outline"
                            placeholder="Password"
                            value={password}
                            onChangeText={setPassword}
                            autoCapitalize="none"
                            autoComplete="current-password"
                            secureTextEntry={!passwordVisible}
                            right={
                                <Pressable
                                    accessibilityRole="button"
                                    accessibilityLabel={passwordVisible ? "Hide password" : "Show password"}
                                    onPress={() => setPasswordVisible((visible) => !visible)}
                                    hitSlop={8}
                                >
                                    <Ionicons
                                        name={passwordVisible ? "eye-outline" : "eye-off-outline"}
                                        size={19}
                                        color={colors.muted}
                                    />
                                </Pressable>
                            }
                        />
                    </View>

                    <View style={styles.optionsRow}>
                        <Pressable
                            accessibilityRole="checkbox"
                            accessibilityState={{ checked: remember }}
                            onPress={() => setRemember((value) => !value)}
                            style={styles.rememberRow}
                        >
                            <View style={[styles.checkbox, remember && styles.checkboxChecked]}>
                                {remember && <Text style={styles.checkmark}>✓</Text>}
                            </View>
                            <Text style={styles.rememberLabel}>Remember me</Text>
                        </Pressable>
                        <Pressable accessibilityRole="link" onPress={verifyEmail}>
                            <Text style={styles.actionLink}>Forgot password?</Text>
                        </Pressable>
                    </View>

                    <View style={styles.actions}>
                        <PrimaryButton label="Sign In" onPress={verifyEmail} />
                        <View style={styles.dividerRow}>
                            <View style={styles.divider} />
                            <Text style={styles.orText}>or</Text>
                            <View style={styles.divider} />
                        </View>
                        <GoogleButton onPress={() => undefined} />
                    </View>

                    <View style={styles.footer}>
                        <Text style={styles.footerText}>Don&apos;t have an account? </Text>
                        <Pressable accessibilityRole="link" onPress={() => router.navigate("/moniva/sign-up")}>
                            <Text style={styles.actionLink}>Sign Up</Text>
                        </Pressable>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </WhiteScreen>
    );
}

const styles = StyleSheet.create({
    flex: { flex: 1 },
    content: { flexGrow: 1, paddingTop: 4, paddingBottom: 8 },
    heading: { marginTop: 35 },
    title: { color: colors.ink, fontSize: 26, lineHeight: 32, letterSpacing: -0.3, fontWeight: "700" },
    subtitle: { color: colors.muted, fontSize: 14, marginTop: 3 },
    form: { gap: 16, marginTop: 32 },
    optionsRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 20 },
    rememberRow: { flexDirection: "row", alignItems: "center", gap: 8 },
    checkbox: { width: 16, height: 16, borderRadius: 8, borderWidth: 1, borderColor: colors.outline, alignItems: "center", justifyContent: "center" },
    checkboxChecked: { borderColor: colors.primary, backgroundColor: colors.primary },
    checkmark: { color: colors.white, fontSize: 11, lineHeight: 13, fontWeight: "700" },
    rememberLabel: { color: colors.ink, fontSize: 13 },
    actionLink: { color: colors.primary, fontSize: 13, fontWeight: "600" },
    actions: { marginTop: 28 },
    dividerRow: { flexDirection: "row", alignItems: "center", gap: 12, marginVertical: 20 },
    divider: { height: 1, backgroundColor: colors.outline, flex: 1 },
    orText: { color: colors.muted, fontSize: 13 },
    footer: { marginTop: "auto", flexDirection: "row", justifyContent: "center", paddingTop: 28 },
    footerText: { color: colors.muted, fontSize: 13 },
});