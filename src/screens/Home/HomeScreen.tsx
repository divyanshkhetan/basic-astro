import { View, ScrollView, Text, TouchableOpacity } from "react-native";
import { useState, useEffect } from "react";
import {
  getAllHoroscopes,
  HoroscopeData,
  getHoroscopeBySign,
} from "../../config/horoscopeConfig";
import { colors } from "../../utils/theme";
import Dropdown from "../../components/Dropdown/Dropdown";
import { zodiacSigns } from "../../constants/constants";
import Ionicons from "@expo/vector-icons/Ionicons";
import styles from "./styles";
import Header from "../../components/Header/Header";

export default function HomeScreen() {
  const [allHoroscopes, setAllHoroscopes] = useState<HoroscopeData[]>([]);
  const [selectedSign, setSelectedSign] = useState<string | null>(null);
  const [dropdownSelectedSign, setDropdownSelectedSign] = useState<string>("");
  const [dropdownHoroscope, setDropdownHoroscope] =
    useState<HoroscopeData | null>(null);

  useEffect(() => {
    const horoscopes = getAllHoroscopes();
    setAllHoroscopes(horoscopes);
  }, []);

  const handleDropdownSelect = (value: string | number) => {
    const sign = value as string;
    setDropdownSelectedSign(sign);
    const horoscopeData = getHoroscopeBySign(sign);
    setDropdownHoroscope(horoscopeData);
    // Clear the card selection when using dropdown
    setSelectedSign(null);
  };

  const closeDropdownHoroscope = () => {
    setDropdownSelectedSign("");
    setDropdownHoroscope(null);
  };

  const renderHoroscopeCard = (horoscope: HoroscopeData) => (
    <TouchableOpacity
      key={horoscope.sign}
      style={[
        styles.horoscopeCard,
        selectedSign === horoscope.sign.toLowerCase() && styles.selectedCard,
      ]}
      onPress={() => {
        setSelectedSign(
          selectedSign === horoscope.sign.toLowerCase()
            ? null
            : horoscope.sign.toLowerCase()
        );
        // Clear dropdown selection when using cards
        setDropdownSelectedSign("");
        setDropdownHoroscope(null);
      }}
    >
      <Text style={styles.signTitle}>{horoscope.sign}</Text>
      <Text style={styles.luckyColor}>Lucky Color: {horoscope.luckyColor}</Text>
      <Text style={styles.luckyNumbers}>
        Lucky Numbers: {horoscope.luckyNumbers.join(", ")}
      </Text>
      <Text style={styles.compatibility}>
        Compatible with: {horoscope.compatibility}
      </Text>

      {selectedSign === horoscope.sign.toLowerCase() && (
        <View style={styles.expandedContent}>
          <Text style={styles.horoscopeText}>{horoscope.horoscope}</Text>
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Header />

      <ScrollView
        style={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.horoscopeContainer}>
          <Text style={styles.title}>Today's Horoscopes</Text>
          <Text style={styles.subtitle}>
            Select a sign from dropdown or tap any card below
          </Text>

          <View style={styles.dropdownContainer}>
            <Dropdown
              options={zodiacSigns}
              selectedValue={dropdownSelectedSign}
              onSelect={handleDropdownSelect}
              placeholder="Select your zodiac sign"
              label="Quick Select"
            />
          </View>

          {dropdownHoroscope && (
            <View style={styles.dropdownHoroscopeCard}>
              <View style={styles.cardHeader}>
                <View style={styles.cardHeaderContent}>
                  <View>
                    <Text style={styles.cardTitle}>
                      {dropdownHoroscope.sign}
                    </Text>
                    <Text style={styles.cardSubtitle}>Today's Horoscope</Text>
                  </View>
                  <TouchableOpacity
                    style={styles.closeButton}
                    onPress={closeDropdownHoroscope}
                  >
                    <Ionicons
                      name="close"
                      size={24}
                      color={colors.light.textSecondary}
                    />
                  </TouchableOpacity>
                </View>
              </View>
              <Text style={styles.horoscopeText}>
                {dropdownHoroscope.horoscope}
              </Text>

              <View style={styles.additionalInfo}>
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Lucky Color:</Text>
                  <Text style={styles.infoValue}>
                    {dropdownHoroscope.luckyColor}
                  </Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Lucky Numbers:</Text>
                  <Text style={styles.infoValue}>
                    {dropdownHoroscope.luckyNumbers.join(", ")}
                  </Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Compatibility:</Text>
                  <Text style={styles.infoValue}>
                    {dropdownHoroscope.compatibility}
                  </Text>
                </View>
              </View>
            </View>
          )}
        </View>

        <View style={styles.allHoroscopesContainer}>
          <Text style={styles.sectionTitle}>All Zodiac Signs</Text>
          {allHoroscopes.map(renderHoroscopeCard)}
        </View>
      </ScrollView>
    </View>
  );
}
