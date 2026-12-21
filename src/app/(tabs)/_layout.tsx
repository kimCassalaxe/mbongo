import { Colors } from '@/constants/theme';
import {Ionicons,Feather,} from '@expo/vector-icons';
import { Color, DarkTheme, DefaultTheme, Stack, Tabs, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StyleSheet, useColorScheme } from 'react-native';


export default function TabLayout() {
  return (
    <Tabs 
      screenOptions={{headerShown: false,
        tabBarActiveTintColor:Colors.light.primary,
        tabBarInactiveTintColor:Colors.light.mute,
        tabBarStyle:styles.bar,
      }}
    >
      <Tabs.Screen name="home" options={{ 
        title:"Home",
        tabBarIcon:({color, size ,focused})=>(<Ionicons name={focused?'home':'home-outline'} color={focused?Colors.light.primary:Colors.light.mute} size={size}/>),
      }} />
      <Tabs.Screen name="analise"options={{ 
        title:"Analise",
        tabBarIcon:({color, size, focused})=>(<Ionicons name={focused?'receipt':'receipt-outline'} color={focused?Colors.light.primary:Colors.light.mute} size={size}/>),
      }} />
      <Tabs.Screen name="camera"options={{
        title:"Camera",
        tabBarLabel:()=>null,
        tabBarIcon:({color, size,focused})=>(<Ionicons name={focused?'camera':'camera-outline'}  color={focused?Colors.light.primary:Colors.light.mute} size={size} style={focused?{transform:[{scale:2},{translateY:-5}]}:{}}/>),
      }} />
      <Tabs.Screen name="faturas"options={{ 
        title:"Faturas",
        tabBarIcon:({color, size, focused})=>(<Feather name={"bar-chart-2"} size={size}  color={focused?Colors.light.primary:Colors.light.mute}/>),
      }} />
      <Tabs.Screen name="profile" options={{ 
        title:"Prefil",
        tabBarIcon:({color, size, focused})=>(<Ionicons name={focused?'person':'person-outline'}  color={focused?Colors.light.primary:Colors.light.mute} size={size}/>),
      }} />
    </Tabs>
  );
}
const styles = StyleSheet.create({
  bar:{
    backgroundColor:"white",
    paddingVertical:40,
    position:'absolute',
    bottom:5,
  },
});
