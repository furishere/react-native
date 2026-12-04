import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootLayout() {
  return <SafeAreaProvider>
  <Stack>;
  {/* <Stack.Screen name="index" options={{title : "Home", headerShown : false}}/>
  <Stack.Screen name="explore" options={{title : "Explore"}}/> */}
  <Stack.Screen name="(coffee)" options={{headerShown : false}}/> 
  <Stack.Screen name="+not-found"/>
  </Stack>
  </SafeAreaProvider>
}
