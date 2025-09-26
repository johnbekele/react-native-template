import { Text, View } from "react-native";
import { useUsers } from "../hooks/useUsers";

export default function HomeScreen() {
  const { users, isLoading, isError, error, refetch } = useUsers();
  const firstUser = users[0] || {};
  console.log(firstUser);
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Home Screen</Text>
    </View>
  );
}
