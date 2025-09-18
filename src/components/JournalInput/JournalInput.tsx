import { View, Text, TextInput } from "react-native";
import TouchableScale from "react-native-touchable-scale";
import { styles } from "./styles";
import { colors } from "../../utils/theme";

interface JournalInputProps {
  journalText: string;
  setJournalText: (text: string) => void;
  saveJournalEntry: (text: string) => void;
  isLoading: boolean;
}

const JournalInput = ({
  saveJournalEntry,
  isLoading,
  journalText,
  setJournalText,
}: JournalInputProps) => {
  const getSaveButtonStyle = () => ({
    ...styles.saveButton,
    backgroundColor: journalText.trim()
      ? colors.accent[500]
      : colors.neutral[300],
    opacity: isLoading ? 0.6 : 1,
  });
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Daily Journal</Text>
      <View style={styles.inputContainer}>
        <TextInput
          value={journalText}
          onChangeText={(text) => setJournalText(text)}
          editable={!isLoading}
          multiline
          numberOfLines={6}
          style={styles.textInput}
          placeholder="How was your day?"
          placeholderTextColor={colors.light.textSecondary}
        />
      </View>

      <View style={styles.bottomContainer}>
        <TouchableScale
          activeScale={0.96}
          tension={800}
          friction={800}
          style={getSaveButtonStyle()}
          onPress={() => saveJournalEntry(journalText)}
          disabled={isLoading || !journalText.trim()}
        >
          <Text style={styles.saveButtonText}>Save Entry</Text>
        </TouchableScale>
      </View>
    </View>
  );
};

export default JournalInput;
