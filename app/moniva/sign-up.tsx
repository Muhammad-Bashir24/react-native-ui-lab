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

export default function SignUpScreen() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [passwordVisible, setPasswordVisible] = useState(false);

    const createAccount = () => {
        router.navigate({ pathname: "/moniva/otp-verification", params: { email: email || "bashir@email.com" } });
    };

    return (
        <WhiteScreen>
            <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
                <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
                    <BackButton onPress={() => router.back()} />
                    <View style={styles.heading}>
                        <Text style={styles.title}>Create Account</Text>
                        <Text style={styles.subtitle}>Join Moniva and take control of your finances.</Text>
                    </View>

                    <View style={styles.form}>
                        <Field
                            icon="person-outline"
                            placeholder="Full Name"
                            value={name}
                            onChangeText={setName}
                            autoCapitalize="words"
                            autoComplete="name"
                        />
                        <Field
                            icon="mail-outline"
                            placeholder="Email Address"
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoComplete="email"
                        />
                        <Field
                            icon="call-outline"
                            placeholder="Phone Number"
                            value={phone}
                            onChangeText={setPhone}
                            keyboardType="phone-pad"
                            autoComplete="tel"
                            prefix={<Text style={styles.countryPrefix}>🇳🇬 +234</Text>}
                        />
                        <Field
                            icon="lock-closed-outline"
                            placeholder="Create Password"
                            value={password}
                            onChangeText={setPassword}
                            autoCapitalize="none"
                            autoComplete="new-password"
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

                    <View style={styles.actions}>
                        <PrimaryButton label="Create Account" onPress={createAccount} />
                        <View style={styles.dividerRow}>
                            <View style={styles.divider} />
                            <Text style={styles.orText}>or</Text>
                            <View style={styles.divider} />
                        </View>
                        <GoogleButton onPress={() => undefined} />
                    </View>

                    <View style={styles.footer}>
                        <Text style={styles.footerText}>Already have an account? </Text>
                        <Pressable accessibilityRole="link" onPress={() => router.navigate("/moniva/sign-in")}>
                            <Text style={styles.actionLink}>Sign In</Text>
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
    heading: { marginTop: 25 },
    title: { color: colors.ink, fontSize: 26, lineHeight: 32, letterSpacing: -0.3, fontWeight: "700" },
    subtitle: { color: colors.muted, fontSize: 14, marginTop: 3 },
    form: { gap: 12, marginTop: 24 },
    countryPrefix: { color: colors.ink, fontSize: 12, fontWeight: "500" },
    actions: { marginTop: 20 },
    dividerRow: { flexDirection: "row", alignItems: "center", gap: 12, marginVertical: 20 },
    divider: { height: 1, backgroundColor: colors.outline, flex: 1 },
    orText: { color: colors.muted, fontSize: 13 },
    footer: { marginTop: "auto", flexDirection: "row", justifyContent: "center", paddingTop: 28 },
    footerText: { color: colors.muted, fontSize: 13 },
    actionLink: { color: colors.primary, fontSize: 13, fontWeight: "600" },
});