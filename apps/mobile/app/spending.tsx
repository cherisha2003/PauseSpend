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
import { useMemo, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type SpendingCategory =
  | "groceries"
  | "transportation"
  | "dining"
  | "shopping"
  | "health"
  | "fun";

type CategoryOption = {
  id: SpendingCategory;
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
};

const categories: CategoryOption[] = [
  {
    id: "groceries",
    title: "Groceries",
    description: "Food and household essentials",
    icon: "basket-outline",
  },
  {
    id: "transportation",
    title: "Transportation",
    description: "Transit, rides and fuel",
    icon: "bus-outline",
  },
  {
    id: "dining",
    title: "Dining out",
    description: "Restaurants, coffee and snacks",
    icon: "restaurant-outline",
  },
  {
    id: "shopping",
    title: "Shopping",
    description: "Clothing and personal purchases",
    icon: "bag-handle-outline",
  },
  {
    id: "health",
    title: "Health",
    description: "Medicine, pharmacy and care",
    icon: "medkit-outline",
  },
  {
    id: "fun",
    title: "Entertainment",
    description: "Activities, movies and outings",
    icon: "ticket-outline",
  },
];

const quickLimits = [50, 100, 150, 200];

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function SpendingScreen() {
  const [weeklyLimit, setWeeklyLimit] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<
    SpendingCategory[]
  >(["groceries", "transportation"]);
  const [trackCash, setTrackCash] = useState(true);
  const [showErrors, setShowErrors] = useState(false);

  const numericWeeklyLimit = Number(
    weeklyLimit.replace(/,/g, ""),
  );

  const limitIsValid =
    weeklyLimit.trim().length > 0 &&
    Number.isFinite(numericWeeklyLimit) &&
    numericWeeklyLimit > 0;

  const monthlyEstimate = useMemo(
    () => (limitIsValid ? numericWeeklyLimit * 4.33 : 0),
    [limitIsValid, numericWeeklyLimit],
  );

  function formatAmount(value: string) {
    const cleanedValue = value.replace(/[^\d.]/g, "");
    const parts = cleanedValue.split(".");

    if (parts.length > 2) {
      return `${parts[0]}.${parts.slice(1).join("")}`;
    }

    if (parts[1]?.length > 2) {
      return `${parts[0]}.${parts[1].slice(0, 2)}`;
    }

    return cleanedValue;
  }

  function toggleCategory(category: SpendingCategory) {
    setSelectedCategories((currentCategories) => {
      if (currentCategories.includes(category)) {
        return currentCategories.filter(
          (item) => item !== category,
        );
      }

      return [...currentCategories, category];
    });
  }

  function handleContinue() {
    setShowErrors(true);

    if (!limitIsValid) {
      return;
    }

    /*
     * Step 4 will be connected after this screen is complete.
     * The spending preferences will later be saved securely.
     */
  }

  return (
    <SafeAreaView style={styles.screen} edges={["top", "bottom"]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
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
                  Flexible spending
                </Text>

                <Text style={styles.progressCount}>3 of 5</Text>
              </View>

              <View style={styles.progressTrack}>
                <View style={styles.progressFill} />
              </View>
            </View>
          </View>

          <View style={styles.content}>
            <View style={styles.intro}>
              <Text style={styles.eyebrow}>
                SET A COMFORT ZONE
              </Text>

              <Text style={styles.title}>
                What feels safe to spend each week?
              </Text>

              <Text style={styles.description}>
                This is not a strict restriction. PauseSpend uses it to
                notice unusual spending and protect the money reserved
                for your bills.
              </Text>
            </View>

            <View style={styles.limitCard}>
              <View style={styles.cardHeader}>
                <View style={styles.cardIcon}>
                  <Ionicons
                    name="wallet-outline"
                    size={22}
                    color={Colors.primary}
                  />
                </View>

                <View style={styles.cardHeaderCopy}>
                  <Text style={styles.cardTitle}>
                    Weekly comfort limit
                  </Text>

                  <Text style={styles.cardSubtitle}>
                    You can change this whenever you need to.
                  </Text>
                </View>
              </View>

              <View style={styles.amountContainer}>
                <Text style={styles.amountPrefix}>$</Text>

                <TextInput
                  accessibilityLabel="Weekly spending comfort limit"
                  keyboardType="decimal-pad"
                  onChangeText={(value) =>
                    setWeeklyLimit(formatAmount(value))
                  }
                  placeholder="100"
                  placeholderTextColor={Colors.inkMuted}
                  style={styles.amountInput}
                  value={weeklyLimit}
                />

                <Text style={styles.amountPeriod}>per week</Text>
              </View>

              {showErrors && !limitIsValid && (
                <Text style={styles.errorText}>
                  Enter a weekly amount greater than $0.
                </Text>
              )}

              <View style={styles.quickLimits}>
                {quickLimits.map((limit) => {
                  const isSelected =
                    numericWeeklyLimit === limit;

                  return (
                    <Pressable
                      accessibilityRole="button"
                      accessibilityState={{
                        selected: isSelected,
                      }}
                      key={limit}
                      onPress={() =>
                        setWeeklyLimit(limit.toString())
                      }
                      style={({ pressed }) => [
                        styles.quickLimit,
                        isSelected &&
                          styles.quickLimitSelected,
                        pressed && styles.pressed,
                      ]}
                    >
                      <Text
                        style={[
                          styles.quickLimitText,
                          isSelected &&
                            styles.quickLimitTextSelected,
                        ]}
                      >
                        ${limit}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              {limitIsValid && (
                <View style={styles.monthlyEstimate}>
                  <Ionicons
                    name="information-circle-outline"
                    size={18}
                    color={Colors.success}
                  />

                  <Text style={styles.monthlyEstimateText}>
                    That is about{" "}
                    <Text style={styles.monthlyEstimateStrong}>
                      {formatCurrency(monthlyEstimate)} per month
                    </Text>
                    . This estimate does not include the bills you
                    already protected.
                  </Text>
                </View>
              )}
            </View>

            <View style={styles.categoriesSection}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>
                  What do you usually spend on?
                </Text>

                <Text style={styles.sectionDescription}>
                  Select what applies to you. This helps PauseSpend
                  understand your purchases without asking questions
                  every time.
                </Text>
              </View>

              <View style={styles.categoryGrid}>
                {categories.map((category) => {
                  const isSelected =
                    selectedCategories.includes(category.id);

                  return (
                    <Pressable
                      accessibilityRole="checkbox"
                      accessibilityState={{
                        checked: isSelected,
                      }}
                      key={category.id}
                      onPress={() =>
                        toggleCategory(category.id)
                      }
                      style={({ pressed }) => [
                        styles.categoryCard,
                        isSelected &&
                          styles.categoryCardSelected,
                        pressed && styles.pressed,
                      ]}
                    >
                      <View
                        style={[
                          styles.categoryIcon,
                          isSelected &&
                            styles.categoryIconSelected,
                        ]}
                      >
                        <Ionicons
                          name={category.icon}
                          size={21}
                          color={
                            isSelected
                              ? Colors.white
                              : Colors.primary
                          }
                        />
                      </View>

                      <View style={styles.categoryCopy}>
                        <Text style={styles.categoryTitle}>
                          {category.title}
                        </Text>

                        <Text style={styles.categoryDescription}>
                          {category.description}
                        </Text>
                      </View>

                      <View
                        style={[
                          styles.checkBox,
                          isSelected &&
                            styles.checkBoxSelected,
                        ]}
                      >
                        {isSelected && (
                          <Ionicons
                            name="checkmark"
                            size={15}
                            color={Colors.white}
                          />
                        )}
                      </View>
                    </Pressable>
                  );
                })}
              </View>

              <Text style={styles.optionalText}>
                Optional—you can add or remove categories later.
              </Text>
            </View>

            <View style={styles.cashCard}>
              <View style={styles.cashIcon}>
                <Ionicons
                  name="cash-outline"
                  size={21}
                  color={Colors.primary}
                />
              </View>

              <View style={styles.cashCopy}>
                <Text style={styles.cashTitle}>
                  Track cash spending
                </Text>

                <Text style={styles.cashDescription}>
                  Keep a quick “Spent cash” button in the app for
                  purchases that do not appear in your bank account.
                </Text>
              </View>

              <Switch
                accessibilityLabel="Track cash spending"
                onValueChange={setTrackCash}
                thumbColor={Colors.white}
                trackColor={{
                  false: Colors.border,
                  true: Colors.primary,
                }}
                value={trackCash}
              />
            </View>

            <View style={styles.tipCard}>
              <Ionicons
                name="sparkles-outline"
                size={20}
                color={Colors.success}
              />

              <View style={styles.tipCopy}>
                <Text style={styles.tipTitle}>
                  PauseSpend will learn with you
                </Text>

                <Text style={styles.tipDescription}>
                  Your first limit is only a starting point. Future
                  insights can suggest adjustments based on your actual
                  spending, upcoming bills and income.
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
    width: "60%",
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
  limitCard: {
    padding: Spacing.xl,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
    ...Shadow.card,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  cardIcon: {
    width: 46,
    height: 46,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.md,
    backgroundColor: Colors.primarySoft,
  },
  cardHeaderCopy: {
    flex: 1,
  },
  cardTitle: {
    color: Colors.ink,
    fontSize: FontSize.subtitle,
    fontWeight: FontWeight.bold,
  },
  cardSubtitle: {
    color: Colors.inkSecondary,
    fontSize: FontSize.bodySmall,
    lineHeight: 19,
    marginTop: 2,
  },
  amountContainer: {
    minHeight: 68,
    flexDirection: "row",
    alignItems: "center",
    marginTop: Spacing.xl,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.background,
  },
  amountPrefix: {
    color: Colors.ink,
    fontSize: FontSize.title,
    fontWeight: FontWeight.bold,
  },
  amountInput: {
    flex: 1,
    color: Colors.ink,
    fontSize: FontSize.title,
    fontWeight: FontWeight.bold,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.md,
  },
  amountPeriod: {
    color: Colors.inkSecondary,
    fontSize: FontSize.bodySmall,
    fontWeight: FontWeight.medium,
  },
  errorText: {
    color: Colors.danger,
    fontSize: FontSize.caption,
    lineHeight: 18,
    marginTop: Spacing.xs,
  },
  quickLimits: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
    marginTop: Spacing.md,
  },
  quickLimit: {
    flex: 1,
    minWidth: 78,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.pill,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.background,
  },
  quickLimitSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary,
  },
  quickLimitText: {
    color: Colors.ink,
    fontSize: FontSize.bodySmall,
    fontWeight: FontWeight.semibold,
  },
  quickLimitTextSelected: {
    color: Colors.white,
  },
  monthlyEstimate: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: Spacing.xs,
    marginTop: Spacing.lg,
    padding: Spacing.md,
    borderRadius: Radius.md,
    backgroundColor: Colors.primaryLight,
  },
  monthlyEstimateText: {
    flex: 1,
    color: Colors.inkSecondary,
    fontSize: FontSize.bodySmall,
    lineHeight: 20,
  },
  monthlyEstimateStrong: {
    color: Colors.ink,
    fontWeight: FontWeight.bold,
  },
  categoriesSection: {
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
  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  categoryCard: {
    width: "48.8%",
    minHeight: 112,
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  categoryCardSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryLight,
  },
  categoryIcon: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.md,
    backgroundColor: Colors.primarySoft,
  },
  categoryIconSelected: {
    backgroundColor: Colors.primary,
  },
  categoryCopy: {
    marginTop: Spacing.sm,
    paddingRight: Spacing.xl,
  },
  categoryTitle: {
    color: Colors.ink,
    fontSize: FontSize.bodySmall,
    fontWeight: FontWeight.semibold,
  },
  categoryDescription: {
    color: Colors.inkSecondary,
    fontSize: FontSize.caption,
    lineHeight: 17,
    marginTop: 2,
  },
  checkBox: {
    position: "absolute",
    top: Spacing.md,
    right: Spacing.md,
    width: 22,
    height: 22,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.pill,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  checkBoxSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary,
  },
  optionalText: {
    color: Colors.inkMuted,
    fontSize: FontSize.caption,
    marginTop: Spacing.sm,
  },
  cashCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    marginTop: Spacing.xxl,
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  cashIcon: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.md,
    backgroundColor: Colors.primarySoft,
  },
  cashCopy: {
    flex: 1,
  },
  cashTitle: {
    color: Colors.ink,
    fontSize: FontSize.body,
    fontWeight: FontWeight.semibold,
  },
  cashDescription: {
    color: Colors.inkSecondary,
    fontSize: FontSize.caption,
    lineHeight: 18,
    marginTop: 3,
  },
  tipCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: Spacing.sm,
    marginTop: Spacing.lg,
    padding: Spacing.md,
    borderRadius: Radius.md,
    backgroundColor: Colors.primaryLight,
  },
  tipCopy: {
    flex: 1,
  },
  tipTitle: {
    color: Colors.ink,
    fontSize: FontSize.bodySmall,
    fontWeight: FontWeight.semibold,
  },
  tipDescription: {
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