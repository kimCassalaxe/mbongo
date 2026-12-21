import { Colors, Spacing } from "@/constants/theme";
import { StyleSheet, Text, TextInput, View } from "react-native";

type InputTextProps = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
};
export default function InputText(prop: InputTextProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{prop.label}</Text>
      <TextInput
        style={styles.input}
        value={prop.value}
        onChangeText={prop.onChangeText}
        secureTextEntry={prop.secureTextEntry}
      />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: Spacing.two/1,
  },
  label:{
    color:Colors.light.mute,
    fontSize: Spacing.three/1.5,
    fontWeight:400,
  },
  input: {
    backgroundColor:"#ffffff",
    height: 40,
    color: Colors.light.mute,
    borderColor: Colors.light.line,
    paddingHorizontal:Spacing.two,
    borderRadius: Spacing.two,
    outlineWidth:2,
    outlineColor:Colors.light.primary,
  },
});