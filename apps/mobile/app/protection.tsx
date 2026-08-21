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
import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type ProtectionLevel = "gentle" | "balanced" | "strong";

type ProtectionOption = {
  id: ProtectionLevel;
  title: string;
  description: string;
  example: string;
  icon: keyof typeof Ionicons.glyphMap;
  recommended?: boolean;
};

const protectionOptions: ProtectionOption[] = [
  {
    id: "gentle",
    title: "Gentle",
    description:
      "Pause only when a purchase is unusually large or could put an upcoming bill at risk.",
    example:
      "Best if you want very few interruptions and mostly prefer weekly insights.",
    icon: "leaf-outline",
  },
  {
    id: "balanced",
    title: "Balanced",
    description:
      "Pause when spending is faster than usual, exceeds your comfort limit or affects protected bills.",
    example:
      "Best for everyday guidance without being asked about every small purchase.",
    icon: "options-outline",
    recommended: true,
  },
  {
    id: "strong",
    title: "Strong",
    description:
      "Pause more often before nonessential and unusual purchases.",
    example:
      "Best when you want extra accountability while building new spending habits.",
    icon: "shield-checkmark-outline",
  },
];

const previewContent: Record<
  ProtectionLevel,
  {
    title: string;
    message: string;
    status: string;
  }
> = {
  gentle: {
    title: "This purchase is unusually high",
    message:
      "This $85 purchase is larger than your recent spending. Would you like to check your safe-to-spend balance?",
    status: "Only high-risk spending is paused",
  },
  balanced: {
    title: "Quick spending check",
    message:
      "You have used most of this week’s comfort limit. This purchase will not affect your bills, but it may leave less for the rest of the week.",
    status: "Helpful pauses without constant interruptions",
  },
  strong: {
    title: "Do you want to continue?",
    message:
      "This looks like a nonessential purchase. PauseSpend can show what remains after upcoming bills before you decide.",
    status: "More frequent accountability",
  },
};

export default function ProtectionScreen() {
  const [protectionLevel, setProtectionLevel] =
    useState<ProtectionLevel>("balanced");

  const selectedPreview = previewContent[protectionLevel];

  function handleContinue() {
    /*
     * Step 5 will be connected after this screen is complete.
     * The selected protection level will later be saved securely.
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
                  Pause preferences
                </Text>

                <Text style={styles.progressCount}>4 of 5</Text>
              </View>

              <View style={styles.progressTrack}>
                <View style={styles.progressFill} />
              </View>
            </View>
          </View>

          <View style={styles.content}>
            <View style={styles.intro}>
              <Text style={styles.eyebrow}>
                CHOOSE YOUR SUPPORT STYLE
              </Text>

              <Text style={styles.title}>
                How often should PauseSpend step in?
              </Text>

              <Text style={styles.description}>
                Choose one starting style. You can change it anytime,
                temporarily pause alerts or continue a purchase without
                receiving a lecture.
              </Text>
            </View>

            <View style={styles.optionList}>
              {protectionOptions.map((option) => {
                const isSelected =
                  protectionLevel === option.id;

                return (
                  <Pressable
                    accessibilityRole="radio"
                    accessibilityState={{
                      checked: isSelected,
                    }}
                    key={option.id}
                    onPress={() =>
                      setProtectionLevel(option.id)
                    }
                    style={({ pressed }) => [
                      styles.optionCard,
                      isSelected &&
                        styles.optionCardSelected,
                      pressed && styles.pressed,
                    ]}
                  >
                    <View
                      style={[
                        styles.optionIcon,
                        isSelected &&
                          styles.optionIconSelected,
                      ]}
                    >
                      <Ionicons
                        name={option.icon}
                        size={23}
                        color={
                          isSelected
                            ? Colors.white
                            : Colors.primary
                        }
                      />
                    </View>

                    <View style={styles.optionCopy}>
                      <View style={styles.optionTitleRow}>
                        <Text style={styles.optionTitle}>
                          {option.title}
                        </Text>

                        {option.recommended && (
                          <View
                            style={styles.recommendedBadge}
                          >
                            <Text
                              style={styles.recommendedText}
                            >
                              Recommended
                            </Text>
                          </View>
                        )}
                      </View>

                      <Text style={styles.optionDescription}>
                        {option.description}
                      </Text>

                      <Text style={styles.optionExample}>
                        {option.example}
                      </Text>
                    </View>

                    <View
                      style={[
                        styles.radio,
                        isSelected && styles.radioSelected,
                      ]}
                    >
                      {isSelected && (
                        <View style={styles.radioDot} />
                      )}
                    </View>
                  </Pressable>
                );
              })}
            </View>

            <View style={styles.previewSection}>
              <View style={styles.previewHeader}>
                <View>
                  <Text style={styles.previewEyebrow}>
                    EXAMPLE PAUSE
                  </Text>

                  <Text style={styles.previewHeading}>
                    What this could look like
                  </Text>
                </View>

                <View style={styles.previewStatus}>
                  <View style={styles.statusDot} />

                  <Text style={styles.previewStatusText}>
                    {protectionLevel}
                  </Text>
                </View>
              </View>

              <View style={styles.phonePreview}>
                <View style={styles.previewTopRow}>
                  <View style={styles.previewLogo}>
                    <Ionicons
                      name="pause"
                      size={20}
                      color={Colors.white}
                    />
                  </View>

                  <View style={styles.previewBrandCopy}>
                    <Text style={styles.previewBrand}>
                      PauseSpend
                    </Text>

                    <Text style={styles.previewLabel}>
                      Spending check
                    </Text>
                  </View>

                  <View style={styles.nowBadge}>
                    <Text style={styles.nowText}>Now</Text>
                  </View>
                </View>

                <Text style={styles.previewTitle}>
                  {selectedPreview.title}
                </Text>

                <Text style={styles.previewMessage}>
                  {selectedPreview.message}
                </Text>

                <View style={styles.previewButtons}>
                  <View style={styles.reviewButton}>
                    <Text style={styles.reviewButtonText}>
                      Show my balance
                    </Text>
                  </View>

                  <View style={styles.continuePreviewButton}>
                    <Text
                      style={styles.continuePreviewButtonText}
                    >
                      Continue
                    </Text>
                  </View>
                </View>

                <View style={styles.previewFooter}>
                  <Ionicons
                    name="checkmark-circle-outline"
                    size={17}
                    color={Colors.success}
                  />

                  <Text style={styles.previewFooterText}>
                    {selectedPreview.status}
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.promiseCard}>
              <Ionicons
                name="heart-outline"
                size={21}
                color={Colors.success}
              />

              <View style={styles.promiseCopy}>
                <Text style={styles.promiseTitle}>
                  No shame, pressure or lectures
                </Text>

                <Text style={styles.promiseDescription}>
                  If you choose to continue, PauseSpend respects the
                  decision. You can also silence spending checks for one
                  hour whenever you need space.
                </Text>
              </View>
            </View>

            <Pressable
              accessibilityRole="button"
              onPress={handleContinue}
              style={({ pressed }) => [
                styles.continueButton,
                pressed && styles.buttonPressed,
              ]}
            >
              <Text style={styles.continueText}>
                Continue
              </Text>

              <Ionicons
                name="arrow-forward"
                size={20}
                color={Colors.white}
              />
            </Pressable>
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
    width: "80%",
    height: "100%",
    borderRadius: Radius.pill,
    backgroundColor: Colors.success,
  },
  content: {
    width: "100%",
    maxWidth: 620,
    alignSelf: "center",
  },
  intro: {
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
  },
  description: {
    color: Colors.inkSecondary,
    fontSize: FontSize.body,
    lineHeight: 25,
    marginTop: Spacing.md,
  },
  optionList: {
    gap: Spacing.md,
  },
  optionCard: {
    minHeight: 150,
    flexDirection: "row",
    alignItems: "flex-start",
    gap: Spacing.md,
    padding: Spacing.xl,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  optionCardSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryLight,
    ...Shadow.card,
  },
  optionIcon: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.md,
    backgroundColor: Colors.primarySoft,
  },
  optionIconSelected: {
    backgroundColor: Colors.primary,
  },
  optionCopy: {
    flex: 1,
  },
  optionTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  optionTitle: {
    color: Colors.ink,
    fontSize: FontSize.subtitle,
    fontWeight: FontWeight.bold,
  },
  recommendedBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.pill,
    backgroundColor: Colors.primary,
  },
  recommendedText: {
    color: Colors.white,
    fontSize: FontSize.caption,
    fontWeight: FontWeight.semibold,
  },
  optionDescription: {
    color: Colors.inkSecondary,
    fontSize: FontSize.bodySmall,
    lineHeight: 21,
    marginTop: Spacing.sm,
  },
  optionExample: {
    color: Colors.inkMuted,
    fontSize: FontSize.caption,
    lineHeight: 18,
    marginTop: Spacing.sm,
  },
  radio: {
    width: 22,
    height: 22,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.pill,
    borderWidth: 2,
    borderColor: Colors.border,
  },
  radioSelected: {
    borderColor: Colors.primary,
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: Radius.pill,
    backgroundColor: Colors.primary,
  },
  previewSection: {
    marginTop: Spacing.xxl,
  },
  previewHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  previewEyebrow: {
    color: Colors.success,
    fontSize: FontSize.caption,
    fontWeight: FontWeight.bold,
    letterSpacing: 1.3,
  },
  previewHeading: {
    color: Colors.ink,
    fontSize: FontSize.subtitle,
    fontWeight: FontWeight.bold,
    marginTop: 3,
  },
  previewStatus: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 6,
    borderRadius: Radius.pill,
    backgroundColor: Colors.primarySoft,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: Radius.pill,
    backgroundColor: Colors.success,
  },
  previewStatusText: {
    color: Colors.primary,
    fontSize: FontSize.caption,
    fontWeight: FontWeight.semibold,
    textTransform: "capitalize",
  },
  phonePreview: {
    padding: Spacing.xl,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
    ...Shadow.card,
  },
  previewTopRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  previewLogo: {
    width: 42,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.md,
    backgroundColor: Colors.primary,
  },
  previewBrandCopy: {
    flex: 1,
    marginLeft: Spacing.sm,
  },
  previewBrand: {
    color: Colors.ink,
    fontSize: FontSize.body,
    fontWeight: FontWeight.bold,
  },
  previewLabel: {
    color: Colors.inkSecondary,
    fontSize: FontSize.caption,
    marginTop: 2,
  },
  nowBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 5,
    borderRadius: Radius.pill,
    backgroundColor: Colors.primaryLight,
  },
  nowText: {
    color: Colors.success,
    fontSize: FontSize.caption,
    fontWeight: FontWeight.semibold,
  },
  previewTitle: {
    color: Colors.ink,
    fontSize: FontSize.title,
    fontWeight: FontWeight.bold,
    lineHeight: 31,
    marginTop: Spacing.xl,
  },
  previewMessage: {
    color: Colors.inkSecondary,
    fontSize: FontSize.body,
    lineHeight: 24,
    marginTop: Spacing.sm,
  },
  previewButtons: {
    flexDirection: "row",
    gap: Spacing.sm,
    marginTop: Spacing.xl,
  },
  reviewButton: {
    flex: 1,
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.md,
    backgroundColor: Colors.primary,
  },
  reviewButtonText: {
    color: Colors.white,
    fontSize: FontSize.bodySmall,
    fontWeight: FontWeight.bold,
  },
  continuePreviewButton: {
    flex: 1,
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.background,
  },
  continuePreviewButtonText: {
    color: Colors.ink,
    fontSize: FontSize.bodySmall,
    fontWeight: FontWeight.semibold,
  },
  previewFooter: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.divider,
  },
  previewFooterText: {
    flex: 1,
    color: Colors.inkSecondary,
    fontSize: FontSize.caption,
    lineHeight: 18,
  },
  promiseCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: Spacing.sm,
    marginTop: Spacing.xl,
    padding: Spacing.md,
    borderRadius: Radius.md,
    backgroundColor: Colors.primaryLight,
  },
  promiseCopy: {
    flex: 1,
  },
  promiseTitle: {
    color: Colors.ink,
    fontSize: FontSize.bodySmall,
    fontWeight: FontWeight.semibold,
  },
  promiseDescription: {
    color: Colors.inkSecondary,
    fontSize: FontSize.caption,
    lineHeight: 19,
    marginTop: 3,
  },
  continueButton: {
    minHeight: 58,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    marginTop: Spacing.xl,
    borderRadius: Radius.md,
    backgroundColor: Colors.primary,
  },
  continueText: {
    color: Colors.white,
    fontSize: FontSize.body,
    fontWeight: FontWeight.bold,
  },
  pressed: {
    opacity: 0.7,
  },
  buttonPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.99 }],
  },
});