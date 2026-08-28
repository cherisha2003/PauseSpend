import {
  Colors,
  FontSize,
  FontWeight,
  Radius,
  Shadow,
  Spacing,
} from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type HouseholdMember = {
  id: string;
  name: string;
  initial: string;
  balance: number;
  status: "owes-you" | "you-owe" | "settled";
};

type SharedExpense = {
  id: string;
  title: string;
  description: string;
  amount: number;
  icon: keyof typeof Ionicons.glyphMap;
};

const members: HouseholdMember[] = [
  {
    id: "1",
    name: "Lavanya",
    initial: "L",
    balance: 25,
    status: "owes-you",
  },
  {
    id: "2",
    name: "Siri",
    initial: "S",
    balance: 12.5,
    status: "you-owe",
  },
  {
    id: "3",
    name: "Dikshya",
    initial: "D",
    balance: 0,
    status: "settled",
  },
];

const sharedExpenses: SharedExpense[] = [
  {
    id: "1",
    title: "Electricity",
    description: "You paid · Split with 3 people",
    amount: 96,
    icon: "flash-outline",
  },
  {
    id: "2",
    title: "Internet",
    description: "Lavanya paid · Split equally",
    amount: 60,
    icon: "wifi-outline",
  },
  {
    id: "3",
    title: "Household supplies",
    description: "You paid · Split with Lavanya",
    amount: 28.4,
    icon: "home-outline",
  },
];

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export default function HouseholdScreen() {
  const totalOwedToYou = members
    .filter((member) => member.status === "owes-you")
    .reduce((total, member) => total + member.balance, 0);

  const totalYouOwe = members
    .filter((member) => member.status === "you-owe")
    .reduce((total, member) => total + member.balance, 0);

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.page}>
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>Household</Text>

              <Text style={styles.subtitle}>
                Split shared expenses without the confusion.
              </Text>
            </View>

            <Pressable
              accessibilityLabel="Household settings"
              style={({ pressed }) => [
                styles.iconButton,
                pressed && styles.pressed,
              ]}
            >
              <Ionicons
                name="settings-outline"
                size={21}
                color={Colors.ink}
              />
            </Pressable>
          </View>

          <View style={styles.householdCard}>
            <View style={styles.householdHeader}>
              <View style={styles.householdIcon}>
                <Ionicons
                  name="home"
                  size={24}
                  color={Colors.white}
                />
              </View>

              <View style={styles.householdCopy}>
                <Text style={styles.householdEyebrow}>
                  YOUR HOUSEHOLD
                </Text>

                <Text style={styles.householdName}>
                  Willowest Apartment
                </Text>

                <Text style={styles.householdDescription}>
                  4 members · Equal and custom splits
                </Text>
              </View>
            </View>

            <View style={styles.memberAvatars}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>C</Text>
              </View>

              {members.map((member) => (
                <View key={member.id} style={styles.avatar}>
                  <Text style={styles.avatarText}>
                    {member.initial}
                  </Text>
                </View>
              ))}

              <Pressable
                accessibilityLabel="Invite a household member"
                style={({ pressed }) => [
                  styles.addAvatar,
                  pressed && styles.pressed,
                ]}
              >
                <Ionicons
                  name="add"
                  size={20}
                  color={Colors.primary}
                />
              </Pressable>
            </View>
          </View>

          <View style={styles.balanceGrid}>
            <View style={styles.balanceCard}>
              <View style={styles.balanceIconPositive}>
                <Ionicons
                  name="arrow-down"
                  size={19}
                  color={Colors.success}
                />
              </View>

              <Text style={styles.balanceLabel}>
                You are owed
              </Text>

              <Text style={styles.balancePositive}>
                {formatCurrency(totalOwedToYou)}
              </Text>
            </View>

            <View style={styles.balanceCard}>
              <View style={styles.balanceIconNeutral}>
                <Ionicons
                  name="arrow-up"
                  size={19}
                  color={Colors.primary}
                />
              </View>

              <Text style={styles.balanceLabel}>
                You owe
              </Text>

              <Text style={styles.balanceValue}>
                {formatCurrency(totalYouOwe)}
              </Text>
            </View>
          </View>

          <View style={styles.actionRow}>
            <Pressable
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.primaryAction,
                pressed && styles.buttonPressed,
              ]}
            >
              <Ionicons
                name="add-circle-outline"
                size={21}
                color={Colors.white}
              />

              <Text style={styles.primaryActionText}>
                Add shared expense
              </Text>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.secondaryAction,
                pressed && styles.pressed,
              ]}
            >
              <Ionicons
                name="swap-horizontal-outline"
                size={20}
                color={Colors.primary}
              />

              <Text style={styles.secondaryActionText}>
                Settle up
              </Text>
            </Pressable>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionTitle}>
                  Member balances
                </Text>

                <Text style={styles.sectionDescription}>
                  Who owes what right now
                </Text>
              </View>

              <Pressable
                accessibilityRole="button"
                style={({ pressed }) => [
                  styles.textButton,
                  pressed && styles.pressed,
                ]}
              >
                <Text style={styles.textButtonLabel}>
                  Manage
                </Text>
              </Pressable>
            </View>

            <View style={styles.membersCard}>
              {members.map((member, index) => (
                <Pressable
                  accessibilityRole="button"
                  key={member.id}
                  style={({ pressed }) => [
                    styles.memberRow,
                    index < members.length - 1 &&
                      styles.rowBorder,
                    pressed && styles.rowPressed,
                  ]}
                >
                  <View style={styles.memberAvatar}>
                    <Text style={styles.memberAvatarText}>
                      {member.initial}
                    </Text>
                  </View>

                  <View style={styles.memberCopy}>
                    <Text style={styles.memberName}>
                      {member.name}
                    </Text>

                    <Text style={styles.memberStatus}>
                      {member.status === "owes-you"
                        ? "Owes you"
                        : member.status === "you-owe"
                          ? "You owe"
                          : "All settled"}
                    </Text>
                  </View>

                  <View style={styles.memberAmountArea}>
                    <Text
                      style={[
                        styles.memberAmount,
                        member.status === "owes-you" &&
                          styles.positiveText,
                      ]}
                    >
                      {member.status === "settled"
                        ? "Settled"
                        : formatCurrency(member.balance)}
                    </Text>

                    <Ionicons
                      name="chevron-forward"
                      size={17}
                      color={Colors.inkMuted}
                    />
                  </View>
                </Pressable>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionTitle}>
                  Recent shared expenses
                </Text>

                <Text style={styles.sectionDescription}>
                  Latest household activity
                </Text>
              </View>

              <Pressable
                accessibilityRole="button"
                style={({ pressed }) => [
                  styles.textButton,
                  pressed && styles.pressed,
                ]}
              >
                <Text style={styles.textButtonLabel}>
                  View all
                </Text>
              </Pressable>
            </View>

            <View style={styles.expensesCard}>
              {sharedExpenses.map((expense, index) => (
                <Pressable
                  accessibilityRole="button"
                  key={expense.id}
                  style={({ pressed }) => [
                    styles.expenseRow,
                    index < sharedExpenses.length - 1 &&
                      styles.rowBorder,
                    pressed && styles.rowPressed,
                  ]}
                >
                  <View style={styles.expenseIcon}>
                    <Ionicons
                      name={expense.icon}
                      size={21}
                      color={Colors.primary}
                    />
                  </View>

                  <View style={styles.expenseCopy}>
                    <Text style={styles.expenseTitle}>
                      {expense.title}
                    </Text>

                    <Text style={styles.expenseDescription}>
                      {expense.description}
                    </Text>
                  </View>

                  <View style={styles.expenseAmountArea}>
                    <Text style={styles.expenseAmount}>
                      {formatCurrency(expense.amount)}
                    </Text>

                    <Ionicons
                      name="chevron-forward"
                      size={17}
                      color={Colors.inkMuted}
                    />
                  </View>
                </Pressable>
              ))}
            </View>
          </View>

          <View style={styles.insightCard}>
            <View style={styles.insightIcon}>
              <Ionicons
                name="sparkles-outline"
                size={21}
                color={Colors.success}
              />
            </View>

            <View style={styles.insightCopy}>
              <Text style={styles.insightTitle}>
                Shared bills stay protected
              </Text>

              <Text style={styles.insightDescription}>
                PauseSpend can include your portion of household bills
                when calculating what is safe for you to spend.
              </Text>
            </View>
          </View>

          <Text style={styles.previewNote}>
            This screen currently uses sample household data for the
            dashboard preview.
          </Text>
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
    paddingBottom: Spacing.xxl,
  },
  page: {
    width: "100%",
    maxWidth: 760,
    alignSelf: "center",
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    color: Colors.ink,
    fontSize: FontSize.title,
    fontWeight: FontWeight.bold,
  },
  subtitle: {
    color: Colors.inkSecondary,
    fontSize: FontSize.bodySmall,
    marginTop: 3,
  },
  iconButton: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.pill,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  householdCard: {
    marginTop: Spacing.xl,
    padding: Spacing.xl,
    borderRadius: Radius.xl,
    backgroundColor: Colors.primary,
    ...Shadow.card,
  },
  householdHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  householdIcon: {
    width: 54,
    height: 54,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.md,
    backgroundColor: "rgba(255,255,255,0.16)",
  },
  householdCopy: {
    flex: 1,
  },
  householdEyebrow: {
    color: Colors.primarySoft,
    fontSize: FontSize.caption,
    fontWeight: FontWeight.bold,
    letterSpacing: 1.2,
  },
  householdName: {
    color: Colors.white,
    fontSize: FontSize.subtitle,
    fontWeight: FontWeight.bold,
    marginTop: 3,
  },
  householdDescription: {
    color: Colors.primarySoft,
    fontSize: FontSize.caption,
    marginTop: 3,
  },
  memberAvatars: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: Spacing.xl,
  },
  avatar: {
    width: 38,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
    marginRight: -6,
    borderRadius: Radius.pill,
    borderWidth: 2,
    borderColor: Colors.primary,
    backgroundColor: Colors.surface,
  },
  avatarText: {
    color: Colors.primary,
    fontSize: FontSize.bodySmall,
    fontWeight: FontWeight.bold,
  },
  addAvatar: {
    width: 38,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: Spacing.md,
    borderRadius: Radius.pill,
    borderWidth: 1,
    borderColor: Colors.primarySoft,
    backgroundColor: Colors.white,
  },
  balanceGrid: {
    flexDirection: "row",
    gap: Spacing.sm,
    marginTop: Spacing.md,
  },
  balanceCard: {
    flex: 1,
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  balanceIconPositive: {
    width: 38,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.md,
    backgroundColor: Colors.primaryLight,
  },
  balanceIconNeutral: {
    width: 38,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.md,
    backgroundColor: Colors.primarySoft,
  },
  balanceLabel: {
    color: Colors.inkSecondary,
    fontSize: FontSize.caption,
    marginTop: Spacing.sm,
  },
  balancePositive: {
    color: Colors.success,
    fontSize: FontSize.subtitle,
    fontWeight: FontWeight.bold,
    marginTop: 3,
  },
  balanceValue: {
    color: Colors.ink,
    fontSize: FontSize.subtitle,
    fontWeight: FontWeight.bold,
    marginTop: 3,
  },
  actionRow: {
    flexDirection: "row",
    gap: Spacing.sm,
    marginTop: Spacing.md,
  },
  primaryAction: {
    flex: 1.25,
    minHeight: 52,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.xs,
    borderRadius: Radius.md,
    backgroundColor: Colors.primary,
  },
  primaryActionText: {
    color: Colors.white,
    fontSize: FontSize.bodySmall,
    fontWeight: FontWeight.bold,
  },
  secondaryAction: {
    flex: 0.75,
    minHeight: 52,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.xs,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  secondaryActionText: {
    color: Colors.primary,
    fontSize: FontSize.bodySmall,
    fontWeight: FontWeight.bold,
  },
  section: {
    marginTop: Spacing.xxl,
  },
  sectionHeader: {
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
    marginTop: 3,
  },
  textButton: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 6,
  },
  textButtonLabel: {
    color: Colors.primary,
    fontSize: FontSize.bodySmall,
    fontWeight: FontWeight.semibold,
  },
  membersCard: {
    overflow: "hidden",
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
    ...Shadow.card,
  },
  memberRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    padding: Spacing.md,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  rowPressed: {
    backgroundColor: Colors.primaryLight,
  },
  memberAvatar: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.pill,
    backgroundColor: Colors.primarySoft,
  },
  memberAvatarText: {
    color: Colors.primary,
    fontSize: FontSize.body,
    fontWeight: FontWeight.bold,
  },
  memberCopy: {
    flex: 1,
  },
  memberName: {
    color: Colors.ink,
    fontSize: FontSize.body,
    fontWeight: FontWeight.semibold,
  },
  memberStatus: {
    color: Colors.inkSecondary,
    fontSize: FontSize.caption,
    marginTop: 3,
  },
  memberAmountArea: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  memberAmount: {
    color: Colors.ink,
    fontSize: FontSize.bodySmall,
    fontWeight: FontWeight.bold,
  },
  positiveText: {
    color: Colors.success,
  },
  expensesCard: {
    overflow: "hidden",
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  expenseRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    padding: Spacing.md,
  },
  expenseIcon: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.md,
    backgroundColor: Colors.primarySoft,
  },
  expenseCopy: {
    flex: 1,
  },
  expenseTitle: {
    color: Colors.ink,
    fontSize: FontSize.bodySmall,
    fontWeight: FontWeight.semibold,
  },
  expenseDescription: {
    color: Colors.inkSecondary,
    fontSize: FontSize.caption,
    lineHeight: 18,
    marginTop: 3,
  },
  expenseAmountArea: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  expenseAmount: {
    color: Colors.ink,
    fontSize: FontSize.bodySmall,
    fontWeight: FontWeight.bold,
  },
  insightCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: Spacing.md,
    marginTop: Spacing.xxl,
    padding: Spacing.md,
    borderRadius: Radius.md,
    backgroundColor: Colors.primaryLight,
  },
  insightIcon: {
    width: 42,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.md,
    backgroundColor: Colors.surface,
  },
  insightCopy: {
    flex: 1,
  },
  insightTitle: {
    color: Colors.ink,
    fontSize: FontSize.bodySmall,
    fontWeight: FontWeight.semibold,
  },
  insightDescription: {
    color: Colors.inkSecondary,
    fontSize: FontSize.caption,
    lineHeight: 18,
    marginTop: 3,
  },
  previewNote: {
    color: Colors.inkMuted,
    fontSize: FontSize.caption,
    lineHeight: 18,
    marginTop: Spacing.md,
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