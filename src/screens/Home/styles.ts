import { StyleSheet } from "react-native";
import theme from "../../utils/theme";
import { colors } from "../../utils/theme";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.light.background,
  },
  scrollContainer: {
    flex: 1,
    paddingTop: theme.spacing.xl,
  },
  scrollContent: {
    paddingBottom: theme.spacing.xl,
  },
  horoscopeContainer: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.xl,
    borderWidth: 1,
    borderColor: colors.light.border,
    borderRadius: theme.borderRadius.xl,
    marginBottom: theme.spacing.xl,
    backgroundColor: colors.light.cardHighlight,
    ...theme.shadows.sm,
  },
  allHoroscopesContainer: {
    paddingHorizontal: theme.spacing.lg,
  },
  title: {
    fontSize: theme.typography.fontSize["2xl"],
    fontWeight: theme.typography.fontWeight.bold,
    color: colors.light.text,
    textAlign: "center",
    marginBottom: theme.spacing.sm,
  },
  subtitle: {
    fontSize: theme.typography.fontSize.base,
    color: colors.light.textSecondary,
    textAlign: "center",
    marginBottom: theme.spacing.xl,
  },
  horoscopeCard: {
    backgroundColor: colors.light.card,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    ...theme.shadows.sm,
    borderWidth: 1,
    borderColor: colors.light.border,
  },
  selectedCard: {
    borderColor: colors.accent[500],
    borderWidth: 2,
    ...theme.shadows.md,
  },
  signTitle: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    color: colors.light.text,
    marginBottom: theme.spacing.sm,
  },
  luckyColor: {
    fontSize: theme.typography.fontSize.sm,
    color: colors.light.textSecondary,
    marginBottom: theme.spacing.xs,
  },
  luckyNumbers: {
    fontSize: theme.typography.fontSize.sm,
    color: colors.light.textSecondary,
    marginBottom: theme.spacing.xs,
  },
  compatibility: {
    fontSize: theme.typography.fontSize.sm,
    color: colors.light.textSecondary,
    marginBottom: theme.spacing.sm,
  },
  expandedContent: {
    marginTop: theme.spacing.md,
    paddingTop: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.light.border,
  },
  horoscopeText: {
    fontSize: theme.typography.fontSize.base,
    color: colors.light.text,
    lineHeight:
      theme.typography.lineHeight.relaxed * theme.typography.fontSize.base,
  },
  dropdownContainer: {
    marginBottom: theme.spacing.lg,
  },
  dropdownHoroscopeCard: {
    backgroundColor: colors.light.card,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.xl,
    marginBottom: theme.spacing.xl,
    ...theme.shadows.md,
    borderWidth: 1,
    borderColor: colors.accent[200],
  },
  cardHeader: {
    marginBottom: theme.spacing.md,
    paddingBottom: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.light.border,
  },
  cardHeaderContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  cardTitle: {
    fontSize: theme.typography.fontSize["2xl"],
    fontWeight: theme.typography.fontWeight.bold,
    color: colors.light.text,
    marginBottom: theme.spacing.xs,
  },
  cardSubtitle: {
    fontSize: theme.typography.fontSize.sm,
    color: colors.light.textSecondary,
    fontWeight: theme.typography.fontWeight.medium,
  },
  closeButton: {
    padding: theme.spacing.xs,
    backgroundColor: colors.light.surface,
    borderRadius: theme.borderRadius.sm,
    ...theme.shadows.sm,
  },
  additionalInfo: {
    marginTop: theme.spacing.lg,
    paddingTop: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.light.border,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.sm,
  },
  infoLabel: {
    fontSize: theme.typography.fontSize.sm,
    fontWeight: theme.typography.fontWeight.semibold,
    color: colors.light.textSecondary,
    flex: 1,
  },
  infoValue: {
    fontSize: theme.typography.fontSize.sm,
    color: colors.light.text,
    flex: 2,
    textAlign: "right",
  },
  sectionTitle: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    color: colors.light.text,
    marginTop: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
});

export default styles;
