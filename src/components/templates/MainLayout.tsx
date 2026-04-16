import { View } from "react-native";

export const MainTemplate = ({ children }: any) => {
  return <View style={{ flex: 1, padding: 20 }}>{children}</View>;
};
