import { DatePickerField } from "@/components/date-picker-field";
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

type Bill = {
  id: string;
  name: string;
  amount: number;
  dueDate: string;
  isShared: boolean;
  sharedWith?: string;
};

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

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export default function BillsScreen() {
  const [bills, setBills] = useState<Bill[]>([]);
  const [billName, setBillName] = useState("");
  const [amount, setAmount] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [isShared, setIsShared] = useState(false);
  const [sharedWith, setSharedWith] = useState("");
  const [showErrors, setShowErrors] = useState(false);

  const numericAmount = Number(amount.replace(/,/g, ""));

  const amountIsValid =
    amount.trim().length > 0 &&
    Number.isFinite(numericAmount) &&
    numericAmount > 0;

  const nameIsValid = billName.trim().length > 0;
  const dateIsValid = isValidDate(dueDate);

  const sharedPersonIsValid =
    !isShared || sharedWith.trim().length > 0;

  const formIsValid =
    nameIsValid &&
    amountIsValid &&
    dateIsValid &&
    sharedPersonIsValid;

  const totalProtected = useMemo(
    () => bills.reduce((total, bill) => total + bill.amount, 0),
    [bills],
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

  function resetForm() {
    setBillName("");
    setAmount("");
    setDueDate("");
    setIsShared(false);
    setSharedWith("");
    setShowErrors(false);
  }

  function addBill() {
    setShowErrors(true);

    if (!formIsValid) {
      return;
    }

    const newBill: Bill = {
      id: `${Date.now()}-${Math.random()}`,
      name: billName.trim(),
      amount: numericAmount,
      dueDate,
      isShared,
      sharedWith: isShared ? sharedWith.trim() : undefined,
    };

    setBills((currentBills) => [...currentBills, newBill]);
    resetForm();
  }

  function removeBill(id: string) {
    setBills((currentBills) =>
      currentBills.filter((bill) => bill.id !== id),
    );
  }

  function handleSharedChange(value: boolean) {
    setIsShared(value);

    if (!value) {
      setSharedWith("");
    }
  }

  function continueToNextStep() {
    /*
     * Step 3 will be connected after this screen is complete.
     * Bills will later be saved securely to the backend.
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
                <Text style={styles.progressText}>Your bills</Text>
                <Text style={styles.progressCount}>2 of 5</Text>
              </View>

              <View style={styles.progressTrack}>
                <View style={styles.progressFill} />
              </View>
            </View>
          </View>

          <View style={styles.content}>
            <View style={styles.intro}>
              <Text style={styles.eyebrow}>PROTECT WHAT MATTERS</Text>

              <Text style={styles.title}>
                What needs to be paid?
              </Text>

              <Text style={styles.description}>
                Add your regular bills so PauseSpend knows what money
                should stay protected.
              </Text>
            </View>

            <View style={styles.formCard}>
              <View style={styles.formHeader}>
                <View style={styles.formIcon}>
                  <Ionicons
                    name="receipt-outline"
                    size={22}
                    color={Colors.primary}
                  />
                </View>

                <View style={styles.formHeaderCopy}>
                  <Text style={styles.formTitle}>Add a bill</Text>
                  <Text style={styles.formSubtitle}>
                    Only the essentials—we’ll handle the rest later.
                  </Text>
                </View>
              </View>

              <View style={styles.fieldGroup}>
                <Text style={styles.label}>Bill name</Text>

                <TextInput
                  accessibilityLabel="Bill name"
                  autoCapitalize="words"
                  onChangeText={setBillName}
                  placeholder="Rent, electricity, internet..."
                  placeholderTextColor={Colors.inkMuted}
                  style={[
                    styles.input,
                    showErrors &&
                      !nameIsValid &&
                      styles.inputError,
                  ]}
                  value={billName}
                />

                {showErrors && !nameIsValid && (
                  <Text style={styles.errorText}>
                    Enter a name for this bill.
                  </Text>
                )}
              </View>

              <View style={styles.fieldGroup}>
                <Text style={styles.label}>Your amount</Text>

                <Text style={styles.helper}>
                  Enter only your share if the bill is shared.
                </Text>

                <View
                  style={[
                    styles.amountInput,
                    showErrors &&
                      !amountIsValid &&
                      styles.inputError,
                  ]}
                >
                  <Text style={styles.inputPrefix}>$</Text>

                  <TextInput
                    accessibilityLabel="Your bill amount"
                    keyboardType="decimal-pad"
                    onChangeText={(value) =>
                      setAmount(formatAmount(value))
                    }
                    placeholder="0.00"
                    placeholderTextColor={Colors.inkMuted}
                    style={styles.amountTextInput}
                    value={amount}
                  />
                </View>

                {showErrors && !amountIsValid && (
                  <Text style={styles.errorText}>
                    Enter an amount greater than $0.
                  </Text>
                )}
              </View>

              <View style={styles.fieldGroup}>
                <Text style={styles.label}>Due date</Text>

                <DatePickerField
  label="Bill due date"
  hasError={showErrors && !dateIsValid}
  onChange={setDueDate}
  value={dueDate}
/>

                {showErrors && !dateIsValid && (
                  <Text style={styles.errorText}>
                    Choose the date this bill is due.
                  </Text>
                )}
              </View>

              <View style={styles.sharedCard}>
                <View style={styles.sharedRow}>
                  <View style={styles.sharedIcon}>
                    <Ionicons
                      name="people-outline"
                      size={20}
                      color={Colors.primary}
                    />
                  </View>

                  <View style={styles.sharedCopy}>
                    <Text style={styles.sharedTitle}>
                      Shared with someone?
                    </Text>

                    <Text style={styles.sharedDescription}>
                      Use this for roommates or shared household bills.
                    </Text>
                  </View>

                  <Switch
                    accessibilityLabel="Shared bill"
                    onValueChange={handleSharedChange}
                    thumbColor={Colors.white}
                    trackColor={{
                      false: Colors.border,
                      true: Colors.primary,
                    }}
                    value={isShared}
                  />
                </View>

                {isShared && (
                  <View style={styles.sharedDetails}>
                    <Text style={styles.label}>
                      Who do you pay or share this with?
                    </Text>

                    <TextInput
                      accessibilityLabel="Person this bill is shared with"
                      autoCapitalize="words"
                      onChangeText={setSharedWith}
                      placeholder="Roommate’s name"
                      placeholderTextColor={Colors.inkMuted}
                      style={[
                        styles.input,
                        showErrors &&
                          !sharedPersonIsValid &&
                          styles.inputError,
                      ]}
                      value={sharedWith}
                    />

                    {showErrors && !sharedPersonIsValid && (
                      <Text style={styles.errorText}>
                        Enter the person’s name.
                      </Text>
                    )}

                    <View style={styles.sharedNote}>
                      <Ionicons
                        name="information-circle-outline"
                        size={18}
                        color={Colors.success}
                      />

                      <Text style={styles.sharedNoteText}>
                        PauseSpend records this as one bill, even when
                        you pay your roommate, so it isn’t counted twice.
                      </Text>
                    </View>
                  </View>
                )}
              </View>

              <Pressable
                accessibilityRole="button"
                onPress={addBill}
                style={({ pressed }) => [
                  styles.addButton,
                  pressed && styles.buttonPressed,
                ]}
              >
                <Ionicons
                  name="add"
                  size={20}
                  color={Colors.white}
                />

                <Text style={styles.addButtonText}>Add bill</Text>
              </Pressable>
            </View>

            {bills.length > 0 && (
              <View style={styles.billSection}>
                <View style={styles.billSectionHeader}>
                  <View>
                    <Text style={styles.sectionTitle}>Your bills</Text>
                    <Text style={styles.sectionDescription}>
                      {bills.length}{" "}
                      {bills.length === 1 ? "bill" : "bills"} added
                    </Text>
                  </View>

                  <View style={styles.totalBadge}>
                    <Text style={styles.totalLabel}>Protected</Text>
                    <Text style={styles.totalAmount}>
                      {formatCurrency(totalProtected)}
                    </Text>
                  </View>
                </View>

                <View style={styles.billList}>
                  {bills.map((bill) => (
                    <View key={bill.id} style={styles.billCard}>
                      <View style={styles.billIcon}>
                        <Ionicons
                          name={
                            bill.isShared
                              ? "people-outline"
                              : "receipt-outline"
                          }
                          size={20}
                          color={Colors.primary}
                        />
                      </View>

                      <View style={styles.billCopy}>
                        <Text style={styles.billName}>
                          {bill.name}
                        </Text>

                        <Text style={styles.billMeta}>
                          Due {bill.dueDate}
                        </Text>

                        {bill.isShared && bill.sharedWith && (
                          <Text style={styles.sharedBillMeta}>
                            Shared with {bill.sharedWith}
                          </Text>
                        )}
                      </View>

                      <View style={styles.billRight}>
                        <Text style={styles.billAmount}>
                          {formatCurrency(bill.amount)}
                        </Text>

                        <Pressable
                          accessibilityLabel={`Remove ${bill.name}`}
                          hitSlop={10}
                          onPress={() => removeBill(bill.id)}
                          style={({ pressed }) => [
                            styles.removeButton,
                            pressed && styles.pressed,
                          ]}
                        >
                          <Ionicons
                            name="trash-outline"
                            size={17}
                            color={Colors.danger}
                          />
                        </Pressable>
                      </View>
                    </View>
                  ))}
                </View>
              </View>
            )}

            <View style={styles.privacyNote}>
              <Ionicons
                name="lock-closed-outline"
                size={18}
                color={Colors.success}
              />

              <Text style={styles.privacyText}>
                PauseSpend will never read private roommate messages
                without permission.
              </Text>
            </View>

            <Pressable
              accessibilityRole="button"
              onPress={continueToNextStep}
              style={({ pressed }) => [
                styles.continueButton,
                bills.length === 0 && styles.continueButtonSecondary,
                pressed && styles.buttonPressed,
              ]}
            >
              <Text
                style={[
                  styles.continueText,
                  bills.length === 0 &&
                    styles.continueTextSecondary,
                ]}
              >
                {bills.length === 0
                  ? "I don’t have bills yet"
                  : "Continue"}
              </Text>

              <Ionicons
                name="arrow-forward"
                size={20}
                color={
                  bills.length === 0
                    ? Colors.primary
                    : Colors.white
                }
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
    width: "40%",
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
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
    gap: Spacing.xl,
    ...Shadow.card,
  },
  formHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  formIcon: {
    width: 46,
    height: 46,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.md,
    backgroundColor: Colors.primarySoft,
  },
  formHeaderCopy: {
    flex: 1,
  },
  formTitle: {
    color: Colors.ink,
    fontSize: FontSize.subtitle,
    fontWeight: FontWeight.bold,
  },
  formSubtitle: {
    color: Colors.inkSecondary,
    fontSize: FontSize.bodySmall,
    lineHeight: 19,
    marginTop: 2,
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
  },
  input: {
    minHeight: 56,
    color: Colors.ink,
    fontSize: FontSize.body,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.background,
  },
  inputError: {
    borderColor: Colors.danger,
  },
  amountInput: {
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.background,
  },
  inputPrefix: {
    color: Colors.ink,
    fontSize: FontSize.subtitle,
    fontWeight: FontWeight.semibold,
    marginRight: Spacing.sm,
  },
  amountTextInput: {
    flex: 1,
    color: Colors.ink,
    fontSize: FontSize.body,
    paddingVertical: Spacing.md,
  },
  errorText: {
    color: Colors.danger,
    fontSize: FontSize.caption,
    lineHeight: 18,
  },
  sharedCard: {
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.primaryLight,
  },
  sharedRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  sharedIcon: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.md,
    backgroundColor: Colors.primarySoft,
  },
  sharedCopy: {
    flex: 1,
  },
  sharedTitle: {
    color: Colors.ink,
    fontSize: FontSize.body,
    fontWeight: FontWeight.semibold,
  },
  sharedDescription: {
    color: Colors.inkSecondary,
    fontSize: FontSize.caption,
    lineHeight: 18,
    marginTop: 2,
  },
  sharedDetails: {
    gap: Spacing.sm,
    marginTop: Spacing.lg,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  sharedNote: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: Spacing.xs,
  },
  sharedNoteText: {
    flex: 1,
    color: Colors.inkSecondary,
    fontSize: FontSize.caption,
    lineHeight: 18,
  },
  addButton: {
    minHeight: 54,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    borderRadius: Radius.md,
    backgroundColor: Colors.primary,
  },
  addButtonText: {
    color: Colors.white,
    fontSize: FontSize.body,
    fontWeight: FontWeight.bold,
  },
  billSection: {
    marginTop: Spacing.xxl,
  },
  billSectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: Spacing.md,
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
    marginTop: 2,
  },
  totalBadge: {
    alignItems: "flex-end",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.md,
    backgroundColor: Colors.primarySoft,
  },
  totalLabel: {
    color: Colors.inkSecondary,
    fontSize: FontSize.caption,
  },
  totalAmount: {
    color: Colors.primary,
    fontSize: FontSize.body,
    fontWeight: FontWeight.bold,
    marginTop: 2,
  },
  billList: {
    gap: Spacing.sm,
  },
  billCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  billIcon: {
    width: 42,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.md,
    backgroundColor: Colors.primarySoft,
  },
  billCopy: {
    flex: 1,
  },
  billName: {
    color: Colors.ink,
    fontSize: FontSize.body,
    fontWeight: FontWeight.semibold,
    textTransform: "capitalize",
  },
  billMeta: {
    color: Colors.inkSecondary,
    fontSize: FontSize.caption,
    marginTop: 3,
  },
  sharedBillMeta: {
    color: Colors.success,
    fontSize: FontSize.caption,
    fontWeight: FontWeight.medium,
    marginTop: 3,
  },
  billRight: {
    alignItems: "flex-end",
    gap: Spacing.xs,
  },
  billAmount: {
    color: Colors.ink,
    fontSize: FontSize.body,
    fontWeight: FontWeight.bold,
  },
  removeButton: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.pill,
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
  continueButtonSecondary: {
    borderWidth: 1,
    borderColor: Colors.primary,
    backgroundColor: Colors.surface,
  },
  continueText: {
    color: Colors.white,
    fontSize: FontSize.body,
    fontWeight: FontWeight.bold,
  },
  continueTextSecondary: {
    color: Colors.primary,
  },
  pressed: {
    opacity: 0.7,
  },
  buttonPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.99 }],
  },
});