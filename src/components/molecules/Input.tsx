import { TextInput, View } from "react-native";

export const Input = ({ value, onChange, placeholder }: any) => {
  return (
    <View>
      <TextInput value={value} onChange={onChange} placeholder={placeholder} />
    </View>
  );
};
