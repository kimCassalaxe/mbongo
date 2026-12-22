
import React, { useEffect } from 'react';
import { ActivityIndicator, Image,StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Colors, Spacing } from '@/constants/theme';
import {useRouter } from 'expo-router';

export default function HomeScreen() {

const router = useRouter();

setTimeout(() => {
  // router.replace('/(stackInstructions)/oneScreen');
  router.replace('/(stackAuthentiacat)/logInScreen');
}, 5000);

 
  return (
    <View style={styles.container} >
       <View style={styles.logo} >
        <Image style={styles.icon} source={require('@/assets/img/logo.png')}/>
       </View>
      <Text style={styles.title}>Mbongo</Text>
      <Text style={styles.p}>Controla as tuas faturas e uso seus gastos </Text>
      <ActivityIndicator size="large" color={Colors.light.tint} style={{ marginTop: Spacing.four }} />
      <Text style={styles.version}>Luanda v1.0</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.light.primary,
  },logo:{
    width:"100%",
    justifyContent:"center",
    alignItems:"center",
    padding: Spacing.four,

  },
  icon: {
    width:64*2,
    height:64*2,
    backgroundColor: Colors.light.mute,
    borderRadius: 100,
  },
  title: {
    fontSize: 33,
    alignItems: 'center',
    fontWeight: 'bold',
    color:"#ffffff",
    marginBottom: Spacing.three,
  },
  p: {
    width: '50%',
    fontSize: 13,
    fontWeight:400,
    textAlign: 'center',
    color: Colors.light.tint,
  },
  version: {
    opacity: 0.5,
    fontSize: 13,
    textAlign: 'center',
    color: Colors.light.tint,
    position: 'absolute',
    bottom: 20,
  }
});
