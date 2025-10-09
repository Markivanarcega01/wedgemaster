import { router } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const Login = () => {
  const handleLogin = () => {
    console.log("login form submitted");
    router.navigate("/");
  };
  return (
    <View className="flex-1 justify-center items-center">
      <TouchableOpacity
        className="items-center bg-orange-100 p-4 border-0 rounded-md w-40"
        onPress={handleLogin}
      >
        <Text>Login</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({});
