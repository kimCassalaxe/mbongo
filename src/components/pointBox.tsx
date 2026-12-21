import { Colors } from "@/constants/theme";
import { usePathname, useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

type PointBoxProps = {
  style?: any;
  p1:number;
  p2:number;
  p3:number;
};
export default function PointBox(p: PointBoxProps) {

  return (
    <View style={[styles.container,p.style]}>
      <View id="point-1" style={[{width: p.p1}, styles.title]}></View>
      <View id="point-2" style={[{width: p.p2}, styles.title]}></View>
      <View id="point-3" style={[{width: p.p3}, styles.title]}></View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    borderRadius: 8,
    gap: 4,
  },
  title: {
    
    height: 8,
    backgroundColor: Colors.light.primary,
    borderRadius: 8,
  },
  size:{
    width: 18,
  }
    
});
