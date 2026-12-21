import { Colors, Spacing } from "@/constants/theme";
import Ionicons from "@expo/vector-icons/Ionicons";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

type BtnProps = {
  onPress?: () => void;
  title: string;
  style?: any;
  icon?: any;
  iconName?: any;
};

export default function Btn(pro: BtnProps) {
  return (
    <TouchableOpacity onPress={pro.onPress} style={[styles.button,pro.style]}>
      <Text style={styles.buttonText}>{pro.title}</Text>
      <Ionicons name={pro.icon?pro.iconName:null} size={20} color={Colors.light.line} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "transparent",
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.four,
    borderRadius: Spacing.two,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.two,
  },
  buttonText: {
    color: Colors.light.line,
    fontWeight: 'bold',
  },
});