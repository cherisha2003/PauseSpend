import {
  Colors,
  FontSize,
  FontWeight,
  Radius,
  Shadow,
  Spacing,
} from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { useMemo, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Filter = "All" | "Card" | "Cash" | "Manual";

type Transaction = {
  id: string;
  title: string;
  category: string;
  amount: number;
  date: string;
  method: Exclude<Filter, "All">;
  icon: keyof typeof Ionicons.glyphMap;
};

const filters: Filter[] = ["All", "Card", "Cash", "Manual"];

const transactions: Transaction[] = [
  {
    id: "1",
    title: "Kroger",
    category: "Groceries",
    amount: 22.48,
    date: "Today, 2:14 PM",
    method: "Card",
    icon: "basket-outline",
  },
  {
    id: "2",
    title: "MARTA",
    category: "Transportation",
    amount: 5,
    date: "Yesterday, 9:10 AM",
    method: "Card",
    icon: "bus-outline",
  },
  {
    id: "3",
    title: "Coffee",
    category: "Dining out",
    amount: 6.25,
    date: "Yesterday, 8:36 AM",
    method: "Cash",
    icon: "cafe-outline",
  },
  {
    id: "4",
    title: "Household supplies",
    category: "Household",
    amount: 18.9,
    date: "August 24",
    method: "Manual",
    icon: "home-outline",
  },
  {
    id: "5",
    title: "Target",
    category: "Personal",
    amount: 31.42,
    date: "August 23",
    method: "Card",
    icon: "bag-handle-outline",
  },
];

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export default function ActivityScreen() {
  const [selectedFilter, setSelectedFilter] = useState<Filter>("All");

  const filteredTransactions = useMemo(() => {
    if (selectedFilter === "All") {
      return transactions;
    }

    return transactions.filter(
      (transaction) => transaction.method === selectedFilter,
    );
  }, [selectedFilter]);

  const totalSpent = useMemo(
    () =>
      filteredTransactions.reduce(
        (total, transaction) => total + transaction.amount,
        0,
      ),
    [filteredTransactions],
  );

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.page}>
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>Activity</Text>

              <Text style={styles.subtitle}>
                Review and manage your spending.
              </Text>
            </View>

            <Pressable
              accessibilityLabel="Search transactions"
              style={({ pressed }) => [
                styles.iconButton,
                pressed && styles.pressed,
              ]}
            >
              <Ionicons
                name="search-outline"
                size={21}
                color={Colors.ink}
              />
            </Pressable>
          </View>

          <View style={styles.summaryCard}>
            <View>
              <Text style={styles.summaryLabel}>
                Spending shown
              </Text>

              <Text style={styles.summaryAmount}>
                {formatCurrency(totalSpent)}
              </Text>

              <Text style={styles.summaryDescription}>
                Based on the selected activity filter
              </Text>
            </View>

            <View style={styles.summaryIcon}>
              <Ionicons
                name="wallet-outline"
                size={25}
                color={Colors.white}
              />
            </View>
          </View>

          <View style={styles.quickActions}>
            <Pressable
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.primaryAction,
                pressed && styles.buttonPressed,
              ]}
            >
              <Ionicons
                name="add"
                size={21}
                color={Colors.white}
              />

              <Text style={styles.primaryActionText}>
                Add expense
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
                name="cash-outline"
                size={20}
                color={Colors.primary}
              />

              <Text style={styles.secondaryActionText}>
                Spent cash
              </Text>
            </Pressable>
          </View>

          <View style={styles.filterSection}>
            <Text style={styles.sectionTitle}>
              Transactions
            </Text>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filterRow}
            >
              {filters.map((filter) => {
                const isSelected = selectedFilter === filter;

                return (
                  <Pressable
                    accessibilityRole="button"
                    key={filter}
                    onPress={() => setSelectedFilter(filter)}
                    style={({ pressed }) => [
                      styles.filterButton,
                      isSelected && styles.filterButtonSelected,
                      pressed && styles.pressed,
                    ]}
                  >
                    <Text
                      style={[
                        styles.filterText,
                        isSelected && styles.filterTextSelected,
                      ]}
                    >
                      {filter}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>

          <View style={styles.activityCard}>
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((transaction, index) => (
                <Pressable
                  accessibilityRole="button"
                  key={transaction.id}
                  style={({ pressed }) => [
                    styles.transactionRow,
                    index < filteredTransactions.length - 1 &&
                      styles.transactionBorder,
                    pressed && styles.transactionPressed,
                  ]}
                >
                  <View style={styles.transactionIcon}>
                    <Ionicons
                      name={transaction.icon}
                      size={21}
                      color={Colors.primary}
                    />
                  </View>

                  <View style={styles.transactionCopy}>
                    <Text style={styles.transactionTitle}>
                      {transaction.title}
                    </Text>

                    <Text style={styles.transactionDescription}>
                      {transaction.category} · {transaction.date}
                    </Text>

                    <View style={styles.methodBadge}>
                      <Ionicons
                        name={
                          transaction.method === "Cash"
                            ? "cash-outline"
                            : transaction.method === "Card"
                              ? "card-outline"
                              : "create-outline"
                        }
                        size={13}
                        color={Colors.success}
                      />

                      <Text style={styles.methodText}>
                        {transaction.method}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.amountArea}>
                    <Text style={styles.transactionAmount}>
                      -{formatCurrency(transaction.amount)}
                    </Text>

                    <Ionicons
                      name="chevron-forward"
                      size={17}
                      color={Colors.inkMuted}
                    />
                  </View>
                </Pressable>
              ))
            ) : (
              <View style={styles.emptyState}>
                <View style={styles.emptyIcon}>
                  <Ionicons
                    name="receipt-outline"
                    size={28}
                    color={Colors.primary}
                  />
                </View>

                <Text style={styles.emptyTitle}>
                  No activity found
                </Text>

                <Text style={styles.emptyDescription}>
                  Transactions recorded with this payment method will
                  appear here.
                </Text>
              </View>
            )}
          </View>

          <View style={styles.noticeCard}>
            <View style={styles.noticeIcon}>
              <Ionicons
                name="information-circle-outline"
                size={21}
                color={Colors.success}
              />
            </View>

            <View style={styles.noticeCopy}>
              <Text style={styles.noticeTitle}>
                Preview activity
              </Text>

              <Text style={styles.noticeDescription}>
                These transactions are sample data. Later, this screen
                will show connected, scanned and manually entered
                purchases.
              </Text>
            </View>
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
  summaryCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: Spacing.xl,
    padding: Spacing.xl,
    borderRadius: Radius.xl,
    backgroundColor: Colors.primary,
    ...Shadow.card,
  },
  summaryLabel: {
    color: Colors.primarySoft,
    fontSize: FontSize.bodySmall,
    fontWeight: FontWeight.semibold,
  },
  summaryAmount: {
    color: Colors.white,
    fontSize: FontSize.displaySmall,
    fontWeight: FontWeight.bold,
    marginTop: Spacing.xs,
  },
  summaryDescription: {
    color: Colors.primarySoft,
    fontSize: FontSize.caption,
    marginTop: Spacing.xs,
  },
  summaryIcon: {
    width: 54,
    height: 54,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.pill,
    backgroundColor: "rgba(255,255,255,0.16)",
  },
  quickActions: {
    flexDirection: "row",
    gap: Spacing.sm,
    marginTop: Spacing.md,
  },
  primaryAction: {
    flex: 1,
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
    flex: 1,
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
  filterSection: {
    marginTop: Spacing.xxl,
  },
  sectionTitle: {
    color: Colors.ink,
    fontSize: FontSize.subtitle,
    fontWeight: FontWeight.bold,
  },
  filterRow: {
    gap: Spacing.sm,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xs,
  },
  filterButton: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.pill,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  filterButtonSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary,
  },
  filterText: {
    color: Colors.inkSecondary,
    fontSize: FontSize.bodySmall,
    fontWeight: FontWeight.semibold,
  },
  filterTextSelected: {
    color: Colors.white,
  },
  activityCard: {
    overflow: "hidden",
    marginTop: Spacing.md,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
    ...Shadow.card,
  },
  transactionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    padding: Spacing.md,
  },
  transactionBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  transactionPressed: {
    backgroundColor: Colors.primaryLight,
  },
  transactionIcon: {
    width: 46,
    height: 46,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.md,
    backgroundColor: Colors.primarySoft,
  },
  transactionCopy: {
    flex: 1,
  },
  transactionTitle: {
    color: Colors.ink,
    fontSize: FontSize.body,
    fontWeight: FontWeight.semibold,
  },
  transactionDescription: {
    color: Colors.inkSecondary,
    fontSize: FontSize.caption,
    lineHeight: 18,
    marginTop: 3,
  },
  methodBadge: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 6,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.pill,
    backgroundColor: Colors.primaryLight,
  },
  methodText: {
    color: Colors.success,
    fontSize: FontSize.caption,
    fontWeight: FontWeight.semibold,
  },
  amountArea: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  transactionAmount: {
    color: Colors.ink,
    fontSize: FontSize.bodySmall,
    fontWeight: FontWeight.bold,
  },
  emptyState: {
    alignItems: "center",
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.xxl,
  },
  emptyIcon: {
    width: 58,
    height: 58,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.pill,
    backgroundColor: Colors.primarySoft,
  },
  emptyTitle: {
    color: Colors.ink,
    fontSize: FontSize.body,
    fontWeight: FontWeight.bold,
    marginTop: Spacing.md,
  },
  emptyDescription: {
    maxWidth: 320,
    color: Colors.inkSecondary,
    fontSize: FontSize.bodySmall,
    lineHeight: 20,
    marginTop: Spacing.xs,
    textAlign: "center",
  },
  noticeCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: Spacing.md,
    marginTop: Spacing.xl,
    padding: Spacing.md,
    borderRadius: Radius.md,
    backgroundColor: Colors.primaryLight,
  },
  noticeIcon: {
    width: 42,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.md,
    backgroundColor: Colors.surface,
  },
  noticeCopy: {
    flex: 1,
  },
  noticeTitle: {
    color: Colors.ink,
    fontSize: FontSize.bodySmall,
    fontWeight: FontWeight.semibold,
  },
  noticeDescription: {
    color: Colors.inkSecondary,
    fontSize: FontSize.caption,
    lineHeight: 18,
    marginTop: 3,
  },
  pressed: {
    opacity: 0.7,
  },
  buttonPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.99 }],
  },
});