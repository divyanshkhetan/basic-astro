import { StyleSheet } from "react-native";
import theme from "../../utils/theme";
import { colors } from "../../utils/theme";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: theme.spacing.lg,
  },
  dropdownContainer: {
    marginBottom: theme.spacing.sm,
  },
  welcomeContainer: {
    alignItems: "center",
    paddingVertical: theme.spacing["3xl"],
    gap: theme.spacing.lg,
  },
  welcomeText: {
    fontSize: theme.typography.fontSize.lg,
    color: colors.light.textSecondary,
    textAlign: "center",
    paddingHorizontal: theme.spacing.lg,
    lineHeight:
      theme.typography.lineHeight.relaxed * theme.typography.fontSize.lg,
  },
  card: {
    backgroundColor: colors.light.card,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.xl,
    ...theme.shadows.sm,
    borderWidth: 1,
    borderColor: colors.light.border,
  },
  cardHeader: {
    marginBottom: theme.spacing.md,
    paddingBottom: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.light.border,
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
  horoscopeText: {
    fontSize: theme.typography.fontSize.base,
    color: colors.light.text,
    lineHeight:
      theme.typography.lineHeight.relaxed * theme.typography.fontSize.base,
  },
  loadingText: {
    marginTop: theme.spacing.md,
    fontSize: theme.typography.fontSize.base,
    color: colors.light.textSecondary,
    textAlign: "center",
  },
  errorCard: {
    backgroundColor: colors.error[50],
    borderColor: colors.error[200],
  },
  errorText: {
    fontSize: theme.typography.fontSize.base,
    color: colors.error[600],
    textAlign: "center",
  },
  horoscopeImage: {
    height: theme.normalize(200),
    width: theme.normalize(200),
    borderRadius: theme.borderRadius.xl,
  },
  journalButton: {
    backgroundColor: colors.accent[500],
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: theme.spacing.xl,
    paddingVertical: theme.spacing.lg,
    borderRadius: theme.borderRadius.xl,
    gap: theme.spacing.sm,
    ...theme.shadows.md,
    marginTop: theme.spacing.lg,
  },
  journalButtonText: {
    color: colors.white,
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.semibold,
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
});

export default styles;
