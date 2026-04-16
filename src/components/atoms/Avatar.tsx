import React from "react";
import { View, Image, StyleSheet } from "react-native";

type Props = {
  src?: string;
  alt?: string; 
};

export default function Avatar({ src }: Props) {
  if (!src) {
    return <View style={styles.placeholder} />;
  }

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: src }}
        style={styles.image}
        resizeMode="cover"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 40,
    height: 40,
  },
  image: {
    width: "100%",
    height: "100%",
    borderRadius: 20, // metade do tamanho → círculo
    borderWidth: 1,
    borderColor: "#ccc",
  },
  placeholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#d1d5db",
  },
});