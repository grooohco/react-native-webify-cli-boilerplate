import React from "react";
import { StatusBar } from "react-native";
import { ThemeProvider, Screen } from "@groooh/react-native-webify";
import { appTheme } from "./src/theme";
import { AppTabs } from "./src/components/AppTabs";

export default function App() {
  return (
    <ThemeProvider theme={appTheme}>
      <Screen>
        <StatusBar barStyle="dark-content" />
        <AppTabs />
      </Screen>
    </ThemeProvider>
  );
}
