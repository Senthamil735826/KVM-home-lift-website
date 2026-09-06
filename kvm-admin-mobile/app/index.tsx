import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { router } from "expo-router";

const API_BASE_URL = "https://strainer-washboard-earplugs.ngrok-free.dev";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    const cleanEmail = email.trim();

    if (!cleanEmail || !password) {
      Alert.alert(
        "Missing Details",
        "Please enter your email and password."
      );
      return;
    }

    setLoading(true);

    try {
      console.log("=================================");
      console.log("MOBILE LOGIN");
      console.log("API:", API_BASE_URL);
      console.log("Email:", cleanEmail);
      console.log("=================================");

      const response = await fetch(
        `${API_BASE_URL}/api/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            email: cleanEmail,
            password,
          }),
        }
      );

      const data = await response.json().catch(() => ({}));

      console.log("Login status:", response.status);
      console.log("Login response:", data);

      if (!response.ok) {
        throw new Error(
          data?.message ||
            "Invalid email or password."
        );
      }

      if (!data?.success) {
        throw new Error(
          data?.message ||
            "Login failed."
        );
      }

      console.log("MOBILE LOGIN SUCCESS");

      router.replace("/dashboard");
    } catch (error) {
      console.error(
        "Mobile login error:",
        error
      );

      Alert.alert(
        "Login Failed",
        error instanceof Error
          ? error.message
          : "Unable to connect to the server."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={
        Platform.OS === "ios"
          ? "padding"
          : "height"
      }
    >
      <ScrollView
        contentContainerStyle={
          styles.scrollContent
        }
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>

          {/* LOGO */}
          <View style={styles.logoContainer}>
            <View style={styles.logo}>
              <Text style={styles.logoText}>
                KVM
              </Text>
            </View>

            <Text style={styles.companyName}>
              KVM HOME LIFT
            </Text>

            <Text style={styles.adminText}>
              ADMIN PANEL
            </Text>
          </View>

          {/* LOGIN CARD */}
          <View style={styles.card}>

            <Text style={styles.title}>
              Welcome Back
            </Text>

            <Text style={styles.subtitle}>
              Sign in to access your admin dashboard.
            </Text>

            {/* EMAIL */}
            <View style={styles.field}>
              <Text style={styles.label}>
                Email Address
              </Text>

              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                placeholder="Enter your email"
                placeholderTextColor="#64748b"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                textContentType="emailAddress"
                editable={!loading}
                returnKeyType="next"
              />
            </View>

            {/* PASSWORD */}
            <View style={styles.field}>
              <Text style={styles.label}>
                Password
              </Text>

              <View style={styles.passwordBox}>
                <TextInput
                  style={styles.passwordInput}
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Enter your password"
                  placeholderTextColor="#64748b"
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                  textContentType="password"
                  editable={!loading}
                  returnKeyType="done"
                  onSubmitEditing={handleLogin}
                />

                <Pressable
                  style={styles.showButton}
                  onPress={() =>
                    setShowPassword(
                      (value) => !value
                    )
                  }
                  disabled={loading}
                >
                  <Text style={styles.showText}>
                    {showPassword
                      ? "HIDE"
                      : "SHOW"}
                  </Text>
                </Pressable>
              </View>
            </View>

            {/* LOGIN */}
            <Pressable
              onPress={handleLogin}
              disabled={loading}
              style={({ pressed }) => [
                styles.loginButton,
                pressed &&
                  !loading &&
                  styles.loginPressed,
                loading &&
                  styles.loginDisabled,
              ]}
            >
              {loading ? (
                <ActivityIndicator
                  size="small"
                  color="#020617"
                />
              ) : (
                <Text style={styles.loginText}>
                  SIGN IN
                </Text>
              )}
            </Pressable>

          </View>

          <Text style={styles.footer}>
            KVM Home Lift Admin
          </Text>

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
  },

  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
  },

  content: {
    width: "100%",
    maxWidth: 520,
    alignSelf: "center",
    paddingHorizontal: 22,
    paddingVertical: 40,
  },

  logoContainer: {
    alignItems: "center",
    marginBottom: 28,
  },

  logo: {
    width: 70,
    height: 70,
    borderRadius: 18,
    backgroundColor: "#f59e0b",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },

  logoText: {
    color: "#020617",
    fontSize: 23,
    fontWeight: "900",
    letterSpacing: 2,
  },

  companyName: {
    color: "#ffffff",
    fontSize: 21,
    fontWeight: "900",
    letterSpacing: 1.5,
  },

  adminText: {
    color: "#f59e0b",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 3,
    marginTop: 5,
  },

  card: {
    backgroundColor: "#0f172a",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#1e293b",
    padding: 22,
  },

  title: {
    color: "#ffffff",
    fontSize: 25,
    fontWeight: "900",
  },

  subtitle: {
    color: "#94a3b8",
    fontSize: 14,
    lineHeight: 21,
    marginTop: 7,
    marginBottom: 24,
  },

  field: {
    marginBottom: 18,
  },

  label: {
    color: "#e2e8f0",
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 8,
  },

  input: {
    width: "100%",
    height: 54,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#334155",
    backgroundColor: "#020617",
    color: "#ffffff",
    paddingHorizontal: 15,
    fontSize: 16,
  },

  passwordBox: {
    width: "100%",
    height: 54,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#334155",
    backgroundColor: "#020617",
  },

  passwordInput: {
    flex: 1,
    height: "100%",
    color: "#ffffff",
    paddingHorizontal: 15,
    fontSize: 16,
  },

  showButton: {
    height: "100%",
    paddingHorizontal: 14,
    justifyContent: "center",
  },

  showText: {
    color: "#f59e0b",
    fontSize: 11,
    fontWeight: "900",
  },

  loginButton: {
    height: 54,
    borderRadius: 12,
    backgroundColor: "#f59e0b",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 5,
  },

  loginPressed: {
    opacity: 0.75,
  },

  loginDisabled: {
    opacity: 0.55,
  },

  loginText: {
    color: "#020617",
    fontSize: 14,
    fontWeight: "900",
    letterSpacing: 1.5,
  },

  footer: {
    textAlign: "center",
    color: "#475569",
    fontSize: 12,
    marginTop: 24,
  },
});