
import React from "react";
import {
  ActivityIndicator,
  StyleSheet,
  View,
} from "react-native";
import { WebView } from "react-native-webview";

const ADMIN_URL = "http://192.168.29.90:3000/admin";

export default function AdminScreen() {
  return (
    <View style={styles.container}>
      <WebView
        source={{
          uri: ADMIN_URL,
        }}
        style={styles.webview}
        startInLoadingState
        renderLoading={() => (
          <View style={styles.loading}>
            <ActivityIndicator
              size="large"
              color="#f59e0b"
            />
          </View>
        )}
        javaScriptEnabled
        domStorageEnabled
        sharedCookiesEnabled
        thirdPartyCookiesEnabled
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
  },

  webview: {
    flex: 1,
  },

  loading: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#020617",
  },
});