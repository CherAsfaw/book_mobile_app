import { View, Text, Image, TextInput, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native'
import {Link} from "expo-router"
import styles from "../../../assets/styles/login.style"
import { useState } from 'react';
import { Ionicons } from "@expo/vector-icons";
import { TouchableOpacity } from "react-native";
import COLOR from '../../../constant/colors.js';

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [isLoading, setIsLoading] = useState(false);


  const handleLogin = () => {
   const handleLogin = () => {
     let isValid = true;

     if (!email) {
       setEmailError("Email is required");
       isValid = false;
     }

     if (!password) {
       setPasswordError("Password is required");
       isValid = false;
     }

     if (!isValid) return;

     setIsLoading(true);

     // simulate API call
     setTimeout(() => {
       setIsLoading(false);
       console.log("Login success");
     }, 2000);
   };
  }
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.container}>
        {/* illustration of login screen */}

        <View style={styles.topIllustration}>
          <Image
            source={require("../../../assets/images/illustrator.png")}
            style={styles.illustrationImage}
            contentFit="contain"
          />
        </View>
        {/* form container */}
        <View style={styles.card}>
          <View style={styles.formContainer}>
            <View style={styles.inputGroup}>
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
                  onChangeText={setEmail}
                  style={styles.input}
                  placeholderTextColor={COLOR.placeholderTextColor}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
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
                  onChangeText={setPassword}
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
            </View>
            <TouchableOpacity
              style={styles.button}
              onPress={handleLogin}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>Login</Text>
              )}
            </TouchableOpacity>
            {/* footer */}
            <View style={styles.footer}>
              <Text style={styles.footerText}>Don't have an account?</Text>
              <Link href="/signup" asChild>
                <TouchableOpacity>
                  <Text style={styles.link}>Sign up</Text>
                </TouchableOpacity>
              </Link>
            </View>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}