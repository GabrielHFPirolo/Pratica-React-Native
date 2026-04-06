import { Input } from "@/components/Input";
import { Image, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Image
        source={require("@/assets/Allura - Giant Phone.png")}
        style={styles.illustration}
      />
      <Text style={styles.title}>Entrar</Text>
      <Text style={styles.subtitle}>Acesse a conta usando usuário e senha</Text>

      <Input />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 32,
  },
  illustration: {
    width: "100%",
    height: 300,
    resizeMode: "contain",
    marginTop: 62,
  },
  title: {
    fontSize: 32,
    fontWeight: 800,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: 400,
  },
  input: {
    backgroundColor: "#626262",
  },
});
