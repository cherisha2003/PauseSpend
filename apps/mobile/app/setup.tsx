import {
  Colors,
  FontSize,
  FontWeight,
  Radius,
  Shadow,
  Spacing,
} from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { DatePickerField } from "@/components/date-picker-field";
import { router } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type FinancialProfile = "student" | "employed" | "variable";

type ProfileOption = {
  id: FinancialProfile;
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
};

const profiles: ProfileOption[] = [
  {
    id: "student",
    title: "Student",
    description: "Scholarship, assistantship or family support",
    icon: "school-outline",
  },
  {
    id: "employed",
    title: "Employed",
    description: "A consistent paycheck or salary",
    icon: "briefcase-outline",
  },
  {
    id: "variable",
    title: "Variable income",
    description: "Freelance, hourly or changing income",
    icon: "analytics-outline",
  },
];

function isValidDate(value: string) {
  const match = value.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);

  if (!match) {
    return false;
  }

  const month = Number(match[1]);
  const day = Number(match[2]);
  const year = Number(match[3]);
  const date = new Date(year, month - 1, day);

  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

export default function SetupScreen() {
  const [profile, setProfile] = useState<FinancialProfile | null>(null);
  const [income, setIncome] = useState("");
  const [nextIncomeDate, setNextIncomeDate] = useState("");
  const [showErrors, setShowErrors] = useState(false);

  const numericIncome = Number(income.replace(/,/g, ""));

  const incomeIsValid =
    income.trim().length > 0 &&
    Number.isFinite(numericIncome) &&
    numericIncome > 0;

  const dateIsValid = isValidDate(nextIncomeDate);

  const formIsValid =
    profile !== null && incomeIsValid && dateIsValid;

  function formatIncome(value: string) {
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

  function formatDate(value: string) {
    const digits = value.replace(/\D/g, "").slice(0, 8);

    if (digits.length <= 2) {
      return digits;
    }

    if (digits.length <= 4) {
      return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    }

    return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
  }

  function handleContinue() {
  setShowErrors(true);

  if (!formIsValid) {
    return;
  }

  router.push("/bills");


    /*
     * We will connect this button to the bills setup screen
     * in the next development step.
     */
  }

  return (
    <SafeAreaView style={styles.screen} edges={["top", "bottom"]}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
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
                  <Text style={styles.progressText}>Your income</Text>
                  <Text style={styles.progressCount}>1 of 5</Text>
                </View>

                <View style={styles.progressTrack}>
                  <View style={styles.progressFill} />
                </View>
              </View>
            </View>

            <View style={styles.content}>
              <View style={styles.intro}>
                <Text style={styles.eyebrow}>
                  BUILD YOUR MONEY PLAN
                </Text>

                <Text style={styles.title}>
                  Let&apos;s understand what comes in.
                </Text>

                <Text style={styles.description}>
                  This helps PauseSpend protect your bills and calculate what is
                  actually safe to spend.
                </Text>
              </View>

              <View style={styles.formCard}>
                <View style={styles.fieldGroup}>
                  <Text style={styles.label}>
                    Which best describes your income?
                  </Text>

                  <View style={styles.profileList}>
                    {profiles.map((item) => {
                      const isSelected = profile === item.id;

                      return (
                        <Pressable
                          accessibilityRole="radio"
                          accessibilityState={{ checked: isSelected }}
                          key={item.id}
                          onPress={() => setProfile(item.id)}
                          style={({ pressed }) => [
                            styles.profileOption,
                            isSelected && styles.profileOptionSelected,
                            pressed && styles.pressed,
                          ]}
                        >
                          <View
                            style={[
                              styles.profileIcon,
                              isSelected && styles.profileIconSelected,
                            ]}
                          >
                            <Ionicons
                              name={item.icon}
                              size={21}
                              color={
                                isSelected
                                  ? Colors.white
                                  : Colors.primary
                              }
                            />
                          </View>

                          <View style={styles.profileCopy}>
                            <Text style={styles.profileTitle}>
                              {item.title}
                            </Text>

                            <Text style={styles.profileDescription}>
                              {item.description}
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

                  {showErrors && profile === null && (
                    <Text style={styles.errorText}>
                      Select the option that fits you best.
                    </Text>
                  )}
                </View>

                <View style={styles.fieldGroup}>
                  <Text style={styles.label}>
                    Monthly take-home income
                  </Text>

                  <Text style={styles.helper}>
                    Enter the money available after taxes.
                  </Text>

                  <View
                    style={[
                      styles.inputContainer,
                      showErrors &&
                        !incomeIsValid &&
                        styles.inputError,
                    ]}
                  >
                    <Text style={styles.inputPrefix}>$</Text>

                    <TextInput
                      accessibilityLabel="Monthly take-home income"
                      keyboardType="decimal-pad"
                      onChangeText={(value) =>
                        setIncome(formatIncome(value))
                      }
                      placeholder="1,000"
                      placeholderTextColor={Colors.inkMuted}
                      returnKeyType="done"
                      style={styles.input}
                      value={income}
                    />
                  </View>

                  {showErrors && !incomeIsValid && (
                    <Text style={styles.errorText}>
                      Enter an amount greater than $0.
                    </Text>
                  )}
                </View>

                <View style={styles.fieldGroup}>
                  <Text style={styles.label}>
                    Next income date
                  </Text>

                  <Text style={styles.helper}>
                    We&apos;ll plan your safe-to-spend amount until this date.
                  </Text>

                  <DatePickerField
  value={nextIncomeDate}
  onChange={setNextIncomeDate}
  hasError={showErrors && !dateIsValid}
/>

                  {showErrors && !dateIsValid && (
                    <Text style={styles.errorText}>
                      Enter a valid date using MM/DD/YYYY.
                    </Text>
                  )}
                </View>
              </View>

              <View style={styles.privacyNote}>
                <Ionicons
                  name="lock-closed-outline"
                  size={18}
                  color={Colors.success}
                />

                <Text style={styles.privacyText}>
                  Your financial details stay private and are never sold.
                </Text>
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
                  Continue to bills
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
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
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
    borderRadius: Radius.pill,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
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
    width: "20%",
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
  formCard: {
    padding: Spacing.xl,
    borderRadius: Radius.xl,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: Spacing.xxl,
    ...Shadow.card,
  },
  fieldGroup: {
    gap: Spacing.xs,
  },
  label: {
    color: Colors.ink,
    fontSize: FontSize.body,
    fontWeight: FontWeight.semibold,
  },
  helper: {
    color: Colors.inkSecondary,
    fontSize: FontSize.bodySmall,
    lineHeight: 20,
    marginBottom: Spacing.xs,
  },
  profileList: {
    gap: Spacing.sm,
    marginTop: Spacing.xs,
  },
  profileOption: {
    minHeight: 76,
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  profileOptionSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryLight,
  },
  profileIcon: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.md,
    backgroundColor: Colors.primarySoft,
  },
  profileIconSelected: {
    backgroundColor: Colors.primary,
  },
  profileCopy: {
    flex: 1,
  },
  profileTitle: {
    color: Colors.ink,
    fontSize: FontSize.body,
    fontWeight: FontWeight.semibold,
  },
  profileDescription: {
    color: Colors.inkSecondary,
    fontSize: FontSize.bodySmall,
    lineHeight: 19,
    marginTop: 2,
  },
  radio: {
    width: 21,
    height: 21,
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
    width: 9,
    height: 9,
    borderRadius: Radius.pill,
    backgroundColor: Colors.primary,
  },
  inputContainer: {
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.background,
  },
  inputError: {
    borderColor: Colors.danger,
  },
  inputPrefix: {
    color: Colors.ink,
    fontSize: FontSize.subtitle,
    fontWeight: FontWeight.semibold,
  },
  input: {
    flex: 1,
    color: Colors.ink,
    fontSize: FontSize.body,
    paddingVertical: Spacing.md,
  },
  errorText: {
    color: Colors.danger,
    fontSize: FontSize.caption,
    lineHeight: 18,
    marginTop: Spacing.xxs,
  },
  privacyNote: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    marginTop: Spacing.xl,
    paddingHorizontal: Spacing.xs,
  },
  privacyText: {
    flex: 1,
    color: Colors.inkSecondary,
    fontSize: FontSize.bodySmall,
    lineHeight: 20,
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
    opacity: 0.72,
  },
  buttonPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.99 }],
  },
});