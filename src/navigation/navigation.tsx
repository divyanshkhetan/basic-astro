import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/Home/HomeScreen";
import JournalScreen from "../screens/Journal/JournalScreen";

export const ROUTES = {
  HOME: "HOME",
  JOURNAL: "JOURNAL",
} as const;

const Stack = createNativeStackNavigator();

const RootStack = () => {
  return (
    <Stack.Navigator
      id={undefined}
      initialRouteName={ROUTES.HOME}
      screenOptions={{
        animation: "slide_from_right",
        headerShown: false,
      }}
    >
      <Stack.Screen name={ROUTES.HOME} component={HomeScreen} />
      <Stack.Screen name={ROUTES.JOURNAL} component={JournalScreen} />
    </Stack.Navigator>
  );
};

export default RootStack;
