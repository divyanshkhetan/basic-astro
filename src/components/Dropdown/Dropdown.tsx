import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  StyleSheet,
  Animated,
} from "react-native";
import TouchableScale from "react-native-touchable-scale";
import { theme, colors } from "../../utils/theme";

export interface DropdownOption {
  label: string;
  value: string | number;
  disabled?: boolean;
}

export interface DropdownProps {
  options: DropdownOption[];
  selectedValue?: string | number;
  onSelect: (value: string | number) => void;
  placeholder?: string;
  label?: string;
  style?: any;
  dropdownStyle?: any;
  textStyle?: any;
  placeholderStyle?: any;
  maxHeight?: number;
  searchable?: boolean;
  onSearch?: (query: string) => void;
}

const Dropdown: React.FC<DropdownProps> = ({
  options = [],
  selectedValue,
  onSelect,
  placeholder = "Select an option",
  label,
  style,
  dropdownStyle,
  textStyle,
  placeholderStyle,
  maxHeight = theme.normalize(400),
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [fadeAnim] = useState(new Animated.Value(0));
  const [scaleAnim] = useState(new Animated.Value(0.8));

  const selectedOption = options.find(
    (option) => option.value === selectedValue
  );

  const openDropdown = () => {
    setIsOpen(true);
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const closeDropdown = () => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setIsOpen(false);
    });
  };

  const handleSelect = (value: string | number) => {
    onSelect(value);
    closeDropdown();
  };

  const renderOption = ({ item }: { item: DropdownOption }) => (
    <TouchableScale
      activeScale={0.98}
      tension={300}
      friction={300}
      style={[
        styles.option,
        item.disabled && styles.optionDisabled,
        item.value === selectedValue && styles.optionSelected,
      ]}
      onPress={() => !item.disabled && handleSelect(item.value)}
      disabled={item.disabled}
    >
      <Text
        style={[
          styles.optionText,
          item.disabled && styles.optionTextDisabled,
          item.value === selectedValue && styles.optionTextSelected,
        ]}
      >
        {item.label}
      </Text>
    </TouchableScale>
  );

  return (
    <View style={[styles.container, style]}>
      {/* {label && <Text style={styles.label}>{label}</Text>} */}
      <TouchableScale
        activeScale={0.99}
        tension={400}
        friction={400}
        style={[styles.dropdownButton, dropdownStyle]}
        onPress={() => (isOpen ? closeDropdown() : openDropdown())}
      >
        <Text
          style={[
            styles.dropdownText,
            !selectedOption && styles.placeholderText,
            textStyle,
            !selectedOption && placeholderStyle,
          ]}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </Text>
        <Text style={[styles.arrow, isOpen && styles.arrowOpen]}>▼</Text>
      </TouchableScale>

      <Modal
        visible={isOpen}
        transparent
        animationType="fade"
        onRequestClose={closeDropdown}
      >
        <TouchableOpacity
          activeOpacity={1}
          style={styles.modalOverlay}
          onPress={closeDropdown}
        >
          <Animated.View
            style={[
              { alignItems: "center" },
              {
                opacity: fadeAnim,
                transform: [{ scale: scaleAnim }],
              },
            ]}
          >
            <View style={[styles.dropdownContainer, { maxHeight }]}>
              <View style={styles.dropdownContent}>
                <FlatList
                  data={options}
                  keyExtractor={(item) => item.value.toString()}
                  renderItem={renderOption}
                  showsVerticalScrollIndicator={false}
                  nestedScrollEnabled
                />
              </View>
            </View>
          </Animated.View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.md,
  },
  label: {
    fontSize: theme.typography.fontSize.sm,
    fontWeight: theme.typography.fontWeight.medium,
    color: colors.neutral[700],
    marginBottom: theme.spacing.xs,
  },
  required: {
    color: colors.error[500],
  },
  dropdownButton: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.light.border,
    backgroundColor: colors.light.card,
    width: "100%",
    justifyContent: "space-between",
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.lg,
    borderRadius: theme.borderRadius.xl,
    ...theme.shadows.sm,
  },
  dropdownText: {
    fontSize: theme.typography.fontSize.base,
    color: colors.light.text,
    flex: 1,
    fontWeight: theme.typography.fontWeight.medium,
  },
  placeholderText: {
    color: colors.light.textSecondary,
  },
  dropdownTextDisabled: {
    color: colors.neutral[400],
  },
  arrow: {
    fontSize: theme.typography.fontSize.sm,
    color: colors.light.textSecondary,
    marginLeft: theme.spacing.sm,
    transform: [{ rotate: "0deg" }],
  },
  arrowOpen: {
    transform: [{ rotate: "180deg" }],
  },
  errorText: {
    fontSize: theme.typography.fontSize.sm,
    color: colors.error[500],
    marginTop: theme.spacing.xs,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.3)",
  },
  dropdownContainer: {
    minWidth: theme.normalize(300),
    backgroundColor: colors.light.card,
    borderRadius: theme.borderRadius.xl,
    borderWidth: 1,
    borderColor: colors.light.border,
  },
  dropdownContent: {
    overflow: "hidden",
    minWidth: theme.normalize(300),
  },
  option: {
    width: "100%",
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.light.border,
  },
  optionSelected: {
    backgroundColor: colors.accent[50],
  },
  optionDisabled: {
    backgroundColor: colors.neutral[50],
  },
  optionText: {
    fontSize: theme.typography.fontSize.base,
    color: colors.light.text,
  },
  optionTextSelected: {
    color: colors.accent[600],
    fontWeight: theme.typography.fontWeight.semibold,
  },
  optionTextDisabled: {
    color: colors.neutral[400],
  },
});

export default Dropdown;
