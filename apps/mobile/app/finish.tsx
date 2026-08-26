import {
  Colors,
  FontSize,
  FontWeight,
  Radius,
  Shadow,
  Spacing,
} from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type SetupItem = {
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
};

type LaterOption = {
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
};

const setupItems: SetupItem[] = [
  {
    title: "Income plan",
    description: "Your income timeline is ready.",
    icon: "wallet-outline",
  },
  {
    title: "Protected bills",
    description: "Upcoming bills stay separate from flexible spending.",
    icon: "receipt-outline",
  },
  {
    title: "Weekly comfort zone",
    description: "PauseSpend can notice when spending moves too quickly.",
    icon: "speedometer-outline",
  },
  {
    title: "Pause preferences",
    description: "Your preferred level of spending support is selected.",
    icon: "shield-checkmark-outline",
  },
];

const laterOptions: LaterOption[] = [
  {
    title: "Connect accounts",
    description:
      "Securely connect supported bank accounts when you are ready.",
    icon: "business-outline",
  },
  {
    title: "Upload bills",
    description:
      "Add utility bills, screenshots or PDFs for automatic details.",
    icon: "cloud-upload-outline",
  },
  {
    title: "Scan receipts",
    description:
      "Capture card or cash purchases without entering every item.",
    icon: "scan-outline",
  },
  {
    title: "Create a household",
    description:
      "Split expenses and track money owed between roommates.",
    icon: "people-outline",
  },
];

export default function FinishScreen() {
  function handleFinish() {
    /*
     * The main dashboard will be connected in the next milestone.
     * Onboarding data will later be persisted securely before
     * navigation occurs.
     */
  }

  return (
    <SafeAreaView style={styles.screen} edges={["top", "bottom"]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.page}>
          <View style={styles.header}>
            <Pressable
              accessibilityLabel="Go back"
              hitSlop={12}
              onPress={() => router.back()}
              style={({ pressed }) => [
                styles.backButton,
                pressed && styles.pressed,
              ]}
            >
              <Ionicons
                name="arrow-back"
                size={20}
                color={Colors.primary}
              />
            </Pressable>

            <View style={styles.progressArea}>
              <View style={styles.progressLabels}>
                <Text style={styles.progressText}>
                  Review your setup
                </Text>

                <Text style={styles.progressCount}>5 of 5</Text>
              </View>

              <View style={styles.progressTrack}>
                <View style={styles.progressFill} />
              </View>
            </View>
          </View>

          <View style={styles.content}>
            <View style={styles.successIcon}>
              <View style={styles.successIconInner}>
                <Ionicons
                  name="checkmark"
                  size={38}
                  color={Colors.white}
                />
              </View>

              <View style={styles.sparkleOne}>
                <Ionicons
                  name="sparkles"
                  size={18}
                  color={Colors.success}
                />
              </View>

              <View style={styles.sparkleTwo}>
                <Ionicons
                  name="sparkles"
                  size={14}
                  color={Colors.primary}
                />
              </View>
            </View>

            <View style={styles.intro}>
              <Text style={styles.eyebrow}>
                YOUR PLAN IS READY
              </Text>

              <Text style={styles.title}>
                You’re ready to spend with more clarity.
              </Text>

              <Text style={styles.description}>
                PauseSpend now has the starting information it needs to
                protect important expenses and provide support without
                controlling every decision.
              </Text>
            </View>

            <View style={styles.summaryCard}>
              <View style={styles.summaryHeader}>
                <View>
                  <Text style={styles.summaryTitle}>
                    Setup summary
                  </Text>

                  <Text style={styles.summaryDescription}>
                    You can change any of these settings later.
                  </Text>
                </View>

                <View style={styles.completeBadge}>
                  <Ionicons
                    name="checkmark-circle"
                    size={16}
                    color={Colors.success}
                  />

                  <Text style={styles.completeBadgeText}>
                    Complete
                  </Text>
                </View>
              </View>

              <View style={styles.setupList}>
                {setupItems.map((item, index) => (
                  <View
                    key={item.title}
                    style={[
                      styles.setupItem,
                      index < setupItems.length - 1 &&
                        styles.setupItemBorder,
                    ]}
                  >
                    <View style={styles.setupItemIcon}>
                      <Ionicons
                        name={item.icon}
                        size={20}
                        color={Colors.primary}
                      />
                    </View>

                    <View style={styles.setupItemCopy}>
                      <Text style={styles.setupItemTitle}>
                        {item.title}
                      </Text>

                      <Text
                        style={styles.setupItemDescription}
                      >
                        {item.description}
                      </Text>
                    </View>

                    <View style={styles.setupCheck}>
                      <Ionicons
                        name="checkmark"
                        size={16}
                        color={Colors.white}
                      />
                    </View>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.laterSection}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>
                  Add more whenever you’re ready
                </Text>

                <Text style={styles.sectionDescription}>
                  These are completely optional. You can start manually
                  and connect other services later from the dashboard.
                </Text>
              </View>

              <View style={styles.laterGrid}>
                {laterOptions.map((option) => (
                  <View
                    key={option.title}
                    style={styles.laterCard}
                  >
                    <View style={styles.laterIcon}>
                      <Ionicons
                        name={option.icon}
                        size={21}
                        color={Colors.primary}
                      />
                    </View>

                    <Text style={styles.laterTitle}>
                      {option.title}
                    </Text>

                    <Text style={styles.laterDescription}>
                      {option.description}
                    </Text>

                    <View style={styles.laterBadge}>
                      <Text style={styles.laterBadgeText}>
                        Add later
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.privacyCard}>
              <View style={styles.privacyIcon}>
                <Ionicons
                  name="lock-closed-outline"
                  size={21}
                  color={Colors.success}
                />
              </View>

              <View style={styles.privacyCopy}>
                <Text style={styles.privacyTitle}>
                  Your accounts are not required
                </Text>

                <Text style={styles.privacyDescription}>
                  PauseSpend can work with manual entries. Connecting a
                  bank, utility provider or shared household is always
                  optional and requires your permission.
                </Text>
              </View>
            </View>

            <Pressable
              accessibilityRole="button"
              onPress={handleFinish}
              style={({ pressed }) => [
                styles.finishButton,
                pressed && styles.buttonPressed,
              ]}
            >
              <Text style={styles.finishButtonText}>
                Finish and open dashboard
              </Text>

              <Ionicons
                name="arrow-forward"
                size={20}
                color={Colors.white}
              />
            </Pressable>

            <Text style={styles.footerText}>
              Nothing will be connected or shared automatically.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    flexGrow: 1,
  },
  page: {
    width: "100%",
    maxWidth: 760,
    alignSelf: "center",
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xxl,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    marginBottom: Spacing.section,
  },
  backButton: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.pill,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  progressArea: {
    flex: 1,
  },
  progressLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: Spacing.xs,
  },
  progressText: {
    color: Colors.ink,
    fontSize: FontSize.bodySmall,
    fontWeight: FontWeight.semibold,
  },
  progressCount: {
    color: Colors.inkMuted,
    fontSize: FontSize.bodySmall,
    fontWeight: FontWeight.medium,
  },
  progressTrack: {
    height: 6,
    overflow: "hidden",
    borderRadius: Radius.pill,
    backgroundColor: Colors.primarySoft,
  },
  progressFill: {
    width: "100%",
    height: "100%",
    borderRadius: Radius.pill,
    backgroundColor: Colors.success,
  },
  content: {
    width: "100%",
    maxWidth: 620,
    alignSelf: "center",
  },
  successIcon: {
    width: 96,
    height: 96,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.xl,
  },
  successIconInner: {
    width: 76,
    height: 76,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.pill,
    backgroundColor: Colors.primary,
    ...Shadow.card,
  },
  sparkleOne: {
    position: "absolute",
    top: 0,
    right: 0,
  },
  sparkleTwo: {
    position: "absolute",
    bottom: 5,
    left: 0,
  },
  intro: {
    alignItems: "center",
    marginBottom: Spacing.xxl,
  },
  eyebrow: {
    color: Colors.success,
    fontSize: FontSize.caption,
    fontWeight: FontWeight.bold,
    letterSpacing: 1.6,
    marginBottom: Spacing.sm,
  },
  title: {
    color: Colors.ink,
    fontSize: FontSize.displaySmall,
    fontWeight: FontWeight.bold,
    lineHeight: 40,
    textAlign: "center",
  },
  description: {
    maxWidth: 560,
    color: Colors.inkSecondary,
    fontSize: FontSize.body,
    lineHeight: 25,
    marginTop: Spacing.md,
    textAlign: "center",
  },
  summaryCard: {
    padding: Spacing.xl,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
    ...Shadow.card,
  },
  summaryHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: Spacing.md,
    paddingBottom: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  summaryTitle: {
    color: Colors.ink,
    fontSize: FontSize.subtitle,
    fontWeight: FontWeight.bold,
  },
  summaryDescription: {
    color: Colors.inkSecondary,
    fontSize: FontSize.bodySmall,
    marginTop: 3,
  },
  completeBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 6,
    borderRadius: Radius.pill,
    backgroundColor: Colors.primaryLight,
  },
  completeBadgeText: {
    color: Colors.success,
    fontSize: FontSize.caption,
    fontWeight: FontWeight.semibold,
  },
  setupList: {
    marginTop: Spacing.sm,
  },
  setupItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    paddingVertical: Spacing.md,
  },
  setupItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  setupItemIcon: {
    width: 42,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.md,
    backgroundColor: Colors.primarySoft,
  },
  setupItemCopy: {
    flex: 1,
  },
  setupItemTitle: {
    color: Colors.ink,
    fontSize: FontSize.body,
    fontWeight: FontWeight.semibold,
  },
  setupItemDescription: {
    color: Colors.inkSecondary,
    fontSize: FontSize.caption,
    lineHeight: 18,
    marginTop: 3,
  },
  setupCheck: {
    width: 25,
    height: 25,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.pill,
    backgroundColor: Colors.success,
  },
  laterSection: {
    marginTop: Spacing.xxl,
  },
  sectionHeader: {
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    color: Colors.ink,
    fontSize: FontSize.subtitle,
    fontWeight: FontWeight.bold,
  },
  sectionDescription: {
    color: Colors.inkSecondary,
    fontSize: FontSize.bodySmall,
    lineHeight: 21,
    marginTop: Spacing.xs,
  },
  laterGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  laterCard: {
    width: "48.8%",
    minHeight: 185,
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  laterIcon: {
    width: 42,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.md,
    backgroundColor: Colors.primarySoft,
  },
  laterTitle: {
    color: Colors.ink,
    fontSize: FontSize.body,
    fontWeight: FontWeight.semibold,
    marginTop: Spacing.md,
  },
  laterDescription: {
    color: Colors.inkSecondary,
    fontSize: FontSize.caption,
    lineHeight: 18,
    marginTop: Spacing.xs,
  },
  laterBadge: {
    alignSelf: "flex-start",
    marginTop: "auto",
    paddingHorizontal: Spacing.sm,
    paddingVertical: 5,
    borderRadius: Radius.pill,
    backgroundColor: Colors.primaryLight,
  },
  laterBadgeText: {
    color: Colors.success,
    fontSize: FontSize.caption,
    fontWeight: FontWeight.semibold,
  },
  privacyCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: Spacing.md,
    marginTop: Spacing.xxl,
    padding: Spacing.md,
    borderRadius: Radius.md,
    backgroundColor: Colors.primaryLight,
  },
  privacyIcon: {
    width: 42,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.md,
    backgroundColor: Colors.surface,
  },
  privacyCopy: {
    flex: 1,
  },
  privacyTitle: {
    color: Colors.ink,
    fontSize: FontSize.body,
    fontWeight: FontWeight.semibold,
  },
  privacyDescription: {
    color: Colors.inkSecondary,
    fontSize: FontSize.bodySmall,
    lineHeight: 20,
    marginTop: 3,
  },
  finishButton: {
    minHeight: 58,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    marginTop: Spacing.xl,
    borderRadius: Radius.md,
    backgroundColor: Colors.primary,
  },
  finishButtonText: {
    color: Colors.white,
    fontSize: FontSize.body,
    fontWeight: FontWeight.bold,
  },
  footerText: {
    color: Colors.inkMuted,
    fontSize: FontSize.caption,
    lineHeight: 18,
    marginTop: Spacing.sm,
    textAlign: "center",
  },
  pressed: {
    opacity: 0.7,
  },
  buttonPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.99 }],
  },
});