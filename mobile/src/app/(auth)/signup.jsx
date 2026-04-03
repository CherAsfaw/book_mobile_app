import {
  View,
  Text,
  Platform,
  KeyboardAvoidingView,
  TextInput,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  Keyboard,
  TouchableWithoutFeedback,
} from "react-native";

import styles from "../../../assets/styles/signup.style.js";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import COLOR from "../../../constant/colors.js";
import { useRouter } from "expo-router";
import { useAuthStore } from "../../../store/authStore.js";

export default function Signup() {
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [userNameError, setUserNameError] = useState("");
  const [serverError, setServerError] = useState("");

  const { user, isLoading, register } = useAuthStore();
  const router = useRouter();

  const handleSignUp = async () => {
    let isValid = true;

    setUserNameError("");
    setEmailError("");
    setPasswordError("");
    setServerError("");

    if (!email) {
      setEmailError("Email is required");
      isValid = false;
    }

    if (!password) {
      setPasswordError("Password is required");
      isValid = false;
    }

    if (!userName) {
      isValid = false;
      setUserNameError("Username is required");
    }

    if (!isValid) return;

    try {
      await register(userName, email, password);

      // ✅ navigate after success
      // router.replace("/"); // or "/home"
    } catch (error) {
      setServerError(error.message || "Something went wrong");
    }
  };
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          <View style={styles.card}>
            {/* header */}
            <View style={styles.header}>
              <Text style={styles.title}>BookWorm</Text>
              <Text style={styles.subtitle}>Share your favorite reads</Text>
            </View>
            {/* form */}
            <View style={styles.formContainer}>
              <View style={styles.inputGroup}>
                {/* username input */}
                <Text style={styles.label}>Username</Text>
                <View style={styles.inputContainer}>
                  <Ionicons
                    name="person-outline"
                    size={20}
                    color={COLOR.primary}
                    style={styles.inputIcon}
                  />
                  <TextInput
                    placeholder="John@doe"
                    value={userName}
                    onChangeText={(text) => {
                      setUserName(text);
                      setUserNameError("");
                    }}
                    style={styles.input}
                    placeholderTextColor={COLOR.placeholderTextColor}
                    keyboardType="default"
                    autoCapitalize="none"
                  />
                </View>
                <Text style={styles.errorText}>{userNameError}</Text>

                {/* email input */}
                <Text style={styles.label}>Email</Text>
                <View style={styles.inputContainer}>
                  <Ionicons
                    name="mail-outline"
                    size={20}
                    color={COLOR.primary}
                    style={styles.inputIcon}
                  />
                  <TextInput
                    placeholder="Enter your email"
                    value={email}
                    onChangeText={(text) => {
                      setEmail(text);
                      setEmailError("");
                    }}
                    style={styles.input}
                    placeholderTextColor={COLOR.placeholderTextColor}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>
                <Text style={styles.errorText}>{emailError}</Text>
              </View>

              <View style={styles.inputGroup}>
                {/* password input */}
                <Text style={styles.label}>Password</Text>
                <View style={styles.inputContainer}>
                  <Ionicons
                    name="lock-closed-outline"
                    size={20}
                    color={COLOR.primary}
                    style={styles.inputIcon}
                  />
                  <TextInput
                    placeholder="Enter your password"
                    value={password}
                    onChangeText={(text) => {
                      setPassword(text);
                      setPasswordError("");
                    }}
                    style={styles.input}
                    placeholderTextColor={COLOR.placeholderTextColor}
                    keyboardType="default"
                    secureTextEntry={!showPassword}
                  />
                  <TouchableOpacity
                    onPress={() => setShowPassword(!showPassword)}
                    style={styles.eyeIcon}
                  >
                    <Ionicons
                      name={showPassword ? "eye-off-outline" : "eye-outline"}
                      size={20}
                      color={COLOR.primary}
                    />
                  </TouchableOpacity>
                </View>
                <Text style={styles.errorText}>{passwordError}</Text>
              </View>
              {serverError ? (
                <Text style={{ color: "red", marginBottom: 10 }}>
                  {serverError}
                </Text>
              ) : null}
              {/* sign up button */}
              <TouchableOpacity
                style={styles.button}
                onPress={handleSignUp}
                disabled={isLoading}
              >
                {isLoading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.buttonText}>Sign Up</Text>
                )}
              </TouchableOpacity>
              {/* footer */}
              <View style={styles.footer}>
                <Text style={styles.footerText}>you have an account?</Text>
                {/* <Link href="/" asChild>
                  <TouchableOpacity>
                    <Text style={styles.link}>Login</Text>
                  </TouchableOpacity>
                </Link> */}
                <TouchableOpacity onPress={() => router.back()}>
                  <Text style={styles.link}>Login</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}
