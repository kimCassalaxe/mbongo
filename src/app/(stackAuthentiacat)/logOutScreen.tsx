import { Image } from 'expo-image';
import { SymbolView } from 'expo-symbols';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BottomTabInset, Colors, MaxContentWidth, Spacing } from '@/constants/theme';
import Btn from '@/components/btn';
import { router } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import PointBox from '@/components/pointBox';

export default function TreeScreen() {

  return (
    <View style={[styles.container,]}>
      <View style={[styles.imgContainer  ]}>
        <Ionicons name="camera-outline" size={100} color="#1da2a7" />
      </View>
       <View style={[styles.contentContainer  ]}> 
        <Text style={[styles.titleContainer,]}>Envia para AGT sem papalada.</Text>
        <Text style={[styles.paragraph,]}>Escolhe as faturas,confirma e receba o comprovativo no telemovel.</Text>
       </View>
      <PointBox  style={styles.point} p1={8} p2={8} p3={8*3} />

      <Btn style={styles.btnJump} title="Pular" onPress={() => router.replace('/(tabs)/home')} />
      <Btn style={styles.btn} icon={true} iconName={'arrow-forward'} title="Continuar" onPress={() => router.replace('/(stackInstructions)/twoScreen')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: '100%',
    justifyContent: 'center',
    maxWidth: MaxContentWidth,
    paddingHorizontal: Spacing.four,
    backgroundColor: '#f5f5f5',
  },imgContainer:{
    width: '100%',
    aspectRatio: 1,
    backgroundColor:Colors.light.line,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: Spacing.three,
    paddingHorizontal: Spacing.four,
  },contentContainer:{
    backgroundColor: '#f5f5f5',
    gap: Spacing.two,
  },
  titleContainer: {
    fontSize:Spacing.five,
    fontWeight: 'bold',
    paddingVertical: Spacing.one,
  },paragraph:{
    fontSize:Spacing.three,
    color: Colors.light.mute,
  },btnJump:{
    color: Colors.light.line,
    position: 'absolute',
    top: Spacing.six,
    right: Spacing.two,
  },point:{
    bottom: Spacing.four*3,
    left: Spacing.four,
    position: 'absolute',
  },
  btn: {
    backgroundColor: Colors.light.primary,
    width: '100%',
    bottom: Spacing.four,
    left: Spacing.four,
    position: 'absolute',
  },


});
