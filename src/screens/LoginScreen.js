import { Button, Text, View } from "react-native";

export default function LoginScreen() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Login Page</Text>
      <Button title="Login" onPress={() => console.log("Login")} />
    </View>
  );
}
