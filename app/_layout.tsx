import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import React, { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

function RootLayoutNav() {
  return (
    <Stack screenOptions={{ headerBackTitle: "Voltar" }}>
      <Stack.Screen 
        name="index" 
        options={{ 
          headerShown: false,
        }} 
      />
      <Stack.Screen 
        name="multimetro" 
        options={{ 
          title: "Multímetro na Prática",
          headerStyle: { backgroundColor: '#007BFF' },
          headerTintColor: '#fff',
        }} 
      />
      <Stack.Screen 
        name="circuitos" 
        options={{ 
          title: "Circuitos Residenciais",
          headerStyle: { backgroundColor: '#06B6D4' },
          headerTintColor: '#fff',
        }} 
      />
      <Stack.Screen 
        name="circuitos/serie-paralelo" 
        options={{ 
          title: "Série e Paralelo",
          headerStyle: { backgroundColor: '#06B6D4' },
          headerTintColor: '#fff',
        }} 
      />
      <Stack.Screen 
        name="circuitos/interruptores" 
        options={{ 
          title: "Interruptores",
          headerStyle: { backgroundColor: '#06B6D4' },
          headerTintColor: '#fff',
        }} 
      />
      <Stack.Screen 
        name="circuitos/tomadas-chuveiro" 
        options={{ 
          title: "Tomadas e Chuveiro",
          headerStyle: { backgroundColor: '#06B6D4' },
          headerTintColor: '#fff',
        }} 
      />
      <Stack.Screen 
        name="circuitos/planta" 
        options={{ 
          title: "Planta Elétrica",
          headerStyle: { backgroundColor: '#06B6D4' },
          headerTintColor: '#fff',
        }} 
      />
      <Stack.Screen 
        name="calculadoras" 
        options={{ 
          title: "Calculadoras Elétricas",
          headerStyle: { backgroundColor: '#FFC107' },
          headerTintColor: '#1E1E1E',
        }} 
      />
      <Stack.Screen 
        name="conceitos" 
        options={{ 
          title: "Conceitos Fundamentais",
          headerStyle: { backgroundColor: '#10B981' },
          headerTintColor: '#fff',
        }} 
      />
      <Stack.Screen 
        name="dicionario" 
        options={{ 
          title: "Dicionário Elétrico",
          headerStyle: { backgroundColor: '#8B5CF6' },
          headerTintColor: '#fff',
        }} 
      />
      <Stack.Screen 
        name="quiz" 
        options={{ 
          title: "Quiz Interativo",
          headerStyle: { backgroundColor: '#EC4899' },
          headerTintColor: '#fff',
        }} 
      />
      <Stack.Screen 
        name="guia" 
        options={{ 
          title: "Guia Rápido do Eletricista",
          headerStyle: { backgroundColor: '#F59E0B' },
          headerTintColor: '#1E1E1E',
        }} 
      />
    </Stack>
  );
}

export default function RootLayout() {
  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <RootLayoutNav />
      </GestureHandlerRootView>
    </QueryClientProvider>
  );
}
