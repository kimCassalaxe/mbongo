import { Image } from 'expo-image';
import { SymbolView } from 'expo-symbols';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BottomTabInset, Colors, MaxContentWidth, Spacing } from '@/constants/theme';
import Btn from '@/components/btn';
import { router } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import PointBox from '@/components/pointBox';
import ImgCard from '@/components/imgCard';

export default function OneScreen() {
  return (
    <View style={[styles.container]}>
      <ImgCard usr={require('@/assets/img/scanner.png')}/>
       <View style={[styles.contentContainer  ]}> 
        <Text style={[styles.titleContainer,]}>Fotografa a fatura.Nós lemos o resto.</Text>
        <Text style={[styles.paragraph,]}>Aponta a câmara e os dados ficam organizados, com a foto original gurdadas.</Text>
       </View>
      <PointBox  style={styles.point} p1={8*3} p2={8} p3={8} />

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
