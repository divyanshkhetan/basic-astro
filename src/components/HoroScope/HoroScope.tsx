import { View, Text, ActivityIndicator, Image } from "react-native";
import { TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Ionicons from "@expo/vector-icons/Ionicons";
import Dropdown from "../Dropdown/Dropdown";
import { zodiacSigns } from "../../constants/constants";
import { useEffect, useState } from "react";
import {
  getHoroscope,
  getFullHoroscopeData,
} from "../../services/horoscopeService";
import { colors } from "../../utils/theme";
import { ROUTES } from "../../navigation/navigation";
import styles from "./styles";

const HoroScope = () => {
  const navigation = useNavigation();
  const [selectedZodiacSign, setSelectedZodiacSign] = useState("");
  const [horoscopeData, setHoroscopeData] = useState(null);
  const [fullHoroscopeData, setFullHoroscopeData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (selectedZodiacSign) {
      fetchHoroscopeData();
    }
  }, [selectedZodiacSign]);

  const fetchHoroscopeData = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await getHoroscope(selectedZodiacSign, "today");
      const fullData = getFullHoroscopeData(selectedZodiacSign);
      setHoroscopeData(res.data.horoscope_data);
      setFullHoroscopeData(fullData);
    } catch (error) {
      setError("Failed to fetch horoscope data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleZodiacSelect = (value: string | number) => {
    setSelectedZodiacSign(value as string);
  };

  return (
    <View style={styles.container}>
      <View style={styles.dropdownContainer}>
        <Dropdown
          options={zodiacSigns}
          selectedValue={selectedZodiacSign}
          onSelect={handleZodiacSelect}
          placeholder="Select your zodiac sign"
          label="Zodiac Sign"
        />
      </View>

      {!selectedZodiacSign && (
        <View style={styles.welcomeContainer}>
          <Text style={styles.welcomeText}>
            Select your zodiac sign to discover today's horoscope
          </Text>
        </View>
      )}

      {loading && (
        <View style={styles.card}>
          <ActivityIndicator size="large" color={colors.accent[500]} />
          <Text style={styles.loadingText}>Fetching your horoscope...</Text>
        </View>
      )}

      {error && (
        <View style={[styles.card, styles.errorCard]}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {horoscopeData && !loading && !error && (
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>
              {selectedZodiacSign.charAt(0).toUpperCase() +
                selectedZodiacSign.slice(1)}
            </Text>
            <Text style={styles.cardSubtitle}>Today's Horoscope</Text>
          </View>
          <Text style={styles.horoscopeText}>
            {horoscopeData || "No horoscope data available"}
          </Text>

          {fullHoroscopeData && (
            <View style={styles.additionalInfo}>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Lucky Color:</Text>
                <Text style={styles.infoValue}>
                  {fullHoroscopeData.luckyColor}
                </Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Lucky Numbers:</Text>
                <Text style={styles.infoValue}>
                  {fullHoroscopeData.luckyNumbers.join(", ")}
                </Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Compatibility:</Text>
                <Text style={styles.infoValue}>
                  {fullHoroscopeData.compatibility}
                </Text>
              </View>
            </View>
          )}
        </View>
      )}

      <TouchableOpacity
        style={styles.journalButton}
        onPress={() => navigation.navigate(ROUTES.JOURNAL)}
      >
        <Ionicons name="journal-outline" size={20} color={colors.white} />
        <Text style={styles.journalButtonText}>Write Journal</Text>
      </TouchableOpacity>
    </View>
  );
};

export default HoroScope;
