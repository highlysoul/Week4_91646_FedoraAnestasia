import { Stack } from "expo-router";
import { ScrollView } from "react-native";
import { Avatar, Card, Text } from "react-native-paper";
import styles from "./AppStyles";
import userData from "./data.json";

export default function App() {
  return (
    <>
      <Stack.Screen 
        options={{ 
          title: "User List", 
          headerTitleAlign: "center", 
          headerStyle: {
            backgroundColor: "#84B179",
          },
          headerTintColor: "#fff",
     }} />

      <ScrollView contentContainerStyle={styles.container}>
        {userData.map((user, index) => (
          <Card key={index} style={styles.card}>
            <Card.Content style={styles.cardContent}>
              <Avatar.Image
                source={{ uri: user.photo_url }}
              />
              <Card.Content>
                <Text style={styles.boldText}>{user.name}</Text>
                <Text style={{ color: "#519A66" }}>
                  {user.email}
                </Text>
              </Card.Content>
            </Card.Content>
          </Card>
        ))}
      </ScrollView>
    </>
  );
}