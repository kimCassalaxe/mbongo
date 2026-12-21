import { Image } from 'expo-image';
import { SymbolView } from 'expo-symbols';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BottomTabInset, Colors, MaxContentWidth, Spacing } from '@/constants/theme';
import Btn from '@/components/btn';
import { router } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import PointBox from '@/components/pointBox';
import InputText from '@/components/inputText';
import { useState } from 'react';

export default function logInScreen() {
  const [telefone,setTelefone] = useState('');
  const [nif,setNif] = useState('');

  return (
    <KeyboardAvoidingView
      style={{flex:1}}
      behavior={Platform.OS==="ios"?"padding":"height"}
      keyboardVerticalOffset={Platform.OS ==="ios"?64:0}
    >

    <ScrollView 
      contentContainerStyle={[styles.container,]}
      keyboardShouldPersistTaps='handled'
    >
      <View style={[styles.imgContainer  ]}>
        <Ionicons style={styles.icon} name="bookmark-outline" />
      </View>
      <View style={[styles.contentContainer  ]}> 
        <Text style={[styles.titleContainer,]}>Entra com o seu numero.</Text>
        <Text style={[styles.paragraph,]}>Enviamos um codigo por SMS. Sem palavra-passe.</Text>
      </View>
      <View style={styles.form}>
        <InputText label='Telemovel' onChangeText={(value)=>{setTelefone(value)}} value={telefone}  secureTextEntry={false}/>
        <InputText label='NIF(numero do BI)' onChangeText={(value)=>{setNif(value)}} value={nif}  secureTextEntry={false}/>
        <Text style={styles.label}><Ionicons name='lock-closed-outline' size={14} color={Colors.light.mute}/> Os seus dados ficaram cinfrados no seu telemovel.</Text>
      </View>
      <Btn style={styles.btn} title="Receber codigo" onPress={() => {}} />
      <Text style={styles.labelPrivat}>Ao continuar aceitas os Termos e a Politica de privacidade.</Text>
    </ScrollView>
  </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    height: '100%',
    maxWidth: MaxContentWidth,
    paddingTop: Spacing.six*2,
    paddingHorizontal: Spacing.four,
    backgroundColor:Colors.light.line,
  },imgContainer:{
    
    width: '100%',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    marginBottom: Spacing.three,
  },icon:{
    width:"fit-content",
    padding: Spacing.two,
    backgroundColor: Colors.light.primary,
    borderRadius: Spacing.three,
    fontSize: Spacing.five*2,
    color: Colors.light.line,
  },contentContainer:{
    gap: Spacing.two/4,
    marginBottom: Spacing.four,
  },
  titleContainer: {
    fontSize:Spacing.two*4,
    fontWeight: 'bold',
  },paragraph:{
    fontSize:Spacing.three/1.19,
    color: Colors.light.mute,
    fontWeight:500,
  },form:{
    gap:Spacing.four
  },point:{
    bottom: Spacing.four*3,
    left: Spacing.four,
    position: 'absolute',
  },label:{
     color:Colors.light.mute,
    fontSize: Spacing.three/1.5,
    fontWeight:400,
  },
  btn: {
    backgroundColor: Colors.light.primary,
    width: '100%',
    left: Spacing.four,
    bottom: Spacing.four*(4),
    position: 'absolute',
  },
  labelPrivat:{
    textAlign:'center',
    fontSize:12,
    bottom: Spacing.four,
    position: 'absolute',
    left: Spacing.four,
    color:Colors.light.mute,
  }

});
