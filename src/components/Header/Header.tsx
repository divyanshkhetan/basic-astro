import { View, Text, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Ionicons from "@expo/vector-icons/Ionicons";
import { ROUTES } from "../../navigation/navigation";
import { colors } from "../../utils/theme";
import styles from "./styles";

type RootStackParamList = {
  HOME: undefined;
  JOURNAL: undefined;
};

const Header = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const formatDate = (date: Date) => {
    const weekday = new Intl.DateTimeFormat("en-US", {
      weekday: "long",
    }).format(date);
    const month = new Intl.DateTimeFormat("en-US", { month: "short" }).format(
      date
    );
    const day = new Intl.DateTimeFormat("en-US", { day: "numeric" }).format(
      date
    );

    return `${weekday}, ${month} ${day}`;
  };

  const getTimeBasedGreeting = () => {
    const currentHour = new Date().getHours();

    if (currentHour >= 5 && currentHour < 12) {
      return "Good morning";
    } else if (currentHour >= 12 && currentHour < 17) {
      return "Good afternoon";
    } else if (currentHour >= 17 && currentHour < 21) {
      return "Good evening";
    } else {
      return "Good night";
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <Text style={styles.greeting}>{getTimeBasedGreeting()}</Text>
        <Text style={styles.date}>{formatDate(new Date())}</Text>
      </View>

      <TouchableOpacity
        style={styles.notesButton}
        onPress={() => navigation.navigate(ROUTES.JOURNAL)}
      >
        <Ionicons name="journal-outline" size={20} color={colors.light.text} />
      </TouchableOpacity>
    </View>
  );
};

export default Header;
