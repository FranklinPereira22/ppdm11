import { Text, TouchableOpacity } from "react-native";

export const Button = ({ title, onPress, style }: any) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <Text style={style}>{title}</Text>
    </TouchableOpacity>
  );
};
