import { StyleSheet } from "react-native";
import theme from "../../utils/theme";
import { colors } from "../../utils/theme";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
  },
  title: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    color: colors.light.text,
    marginBottom: theme.spacing.lg,
  },
  emptyStateContainer: {
    backgroundColor: colors.light.card,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing["3xl"],
    alignItems: "center",
    marginTop: theme.spacing.xl,
    ...theme.shadows.sm,
    borderWidth: 1,
    borderColor: colors.light.border,
  },
  emptyStateText: {
    fontSize: theme.typography.fontSize.base,
    color: colors.light.textSecondary,
    textAlign: "center",
    marginTop: theme.spacing.lg,
    lineHeight:
      theme.typography.lineHeight.relaxed * theme.typography.fontSize.base,
  },
  journalEntryContainer: {
    backgroundColor: colors.light.card,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.xl,
    marginBottom: theme.spacing.lg,
    ...theme.shadows.sm,
    borderWidth: 1,
    borderColor: colors.light.border,
  },
  entryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: theme.spacing.md,
    paddingBottom: theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.light.border,
  },
  entryDate: {
    fontSize: theme.typography.fontSize.sm,
    color: colors.light.textSecondary,
    fontWeight: theme.typography.fontWeight.semibold,
  },
  deleteButton: {
    padding: theme.spacing.xs,
    backgroundColor: colors.error[50],
    borderRadius: theme.borderRadius.sm,
  },
  entryContent: {
    fontSize: theme.typography.fontSize.base,
    color: colors.light.text,
    lineHeight:
      theme.typography.lineHeight.relaxed * theme.typography.fontSize.base,
  },
});

export default styles;
