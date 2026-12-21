import { Colors, Spacing } from "@/constants/theme";
import { Image, StyleSheet, View } from "react-native";

type Pro={
  usr : any;
}
export default function ImgCard(p:Pro){
  return(
    <View style={[styles.imgContainer]}>
      <Image style={[styles.icon ]} source={p.usr}/>
    </View>
  );
}

const styles = StyleSheet.create({
  imgContainer:{
      width: '100%',
      aspectRatio: 1,
      backgroundColor:Colors.light.line,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: Spacing.three,
    },
    icon: {
      width:64*4,
      height:64*4,
    }
})