import {
  Colors,
  FontSize,
  FontWeight,
  Radius,
  Shadow,
  Spacing,
} from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { useMemo } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type QuickAction = {
  id: string;
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
};

type ActivityItem = {
  id: string;
  title: string;
  category: string;
  amount: number;
  icon: keyof typeof Ionicons.glyphMap;
  date: string;
};

const quickActions: QuickAction[] = [
  {
    id: "expense",
    title: "Add expense",
    description: "Card or manual",
    icon: "add-circle-outline",
  },
  {
    id: "cash",
    title: "Spent cash",
    description: "Quick cash entry",
    icon: "cash-outline",
  },
  {
    id: "receipt",
    title: "Scan receipt",
    description: "Photo or upload",
    icon: "scan-outline",
  },
  {
    id: "check",
    title: "Check purchase",
    description: "Should I buy it?",
    icon: "help-circle-outline",
  },
];

const recentActivity: ActivityItem[] = [
  {
    id: "1",
    title: "Kroger",
    category: "Groceries",
    amount: 22.48,
    icon: "basket-outline",
    date: "Today",
  },
  {
    id: "2",
    title: "MARTA",
    category: "Transportation",
    amount: 5,
    icon: "bus-outline",
    date: "Yesterday",
  },
  {
    id: "3",
    title: "Coffee",
    category: "Dining out",
    amount: 6.25,
    icon: "cafe-outline",
    date: "Yesterday",
  },
];

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export default function HomeScreen() {
  /*
   * These values are temporary preview data.
   * We will replace them with the saved onboarding data
   * and real transactions when the database is connected.
   */
  const safeToSpend = 312;
  const weeklyLimit = 50;
  const weeklySpent = 38;
  const protectedBills = 450;

  const weeklyProgress = useMemo(() => {
    if (weeklyLimit <= 0) {
      return 0;
    }

    return Math.min(
      Math.round((weeklySpent / weeklyLimit) * 100),
      100,
    );
  }, [weeklyLimit, weeklySpent]);

  const remainingThisWeek = Math.max(
    weeklyLimit - weeklySpent,
    0,
  );

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.page}>
          <View style={styles.topBar}>
            <View style={styles.brandArea}>
              <View style={styles.logo}>
                <Ionicons
                  name="pause"
                  size={21}
                  color={Colors.white}
                />
              </View>

              <View>
                <Text style={styles.brand}>PauseSpend</Text>
                <Text style={styles.greeting}>
                  Good afternoon
                </Text>
              </View>
            </View>

            <View style={styles.topActions}>
              <Pressable
                accessibilityLabel="Notifications"
                style={({ pressed }) => [
                  styles.iconButton,
                  pressed && styles.pressed,
                ]}
              >
                <Ionicons
                  name="notifications-outline"
                  size={21}
                  color={Colors.ink}
                />

                <View style={styles.notificationDot} />
              </Pressable>

              <Pressable
                accessibilityLabel="Open profile"
                style={({ pressed }) => [
                  styles.profileButton,
                  pressed && styles.pressed,
                ]}
              >
                <Ionicons
                  name="person-outline"
                  size={20}
                  color={Colors.primary}
                />
              </Pressable>
            </View>
          </View>

          <View style={styles.previewBadge}>
            <Ionicons
              name="construct-outline"
              size={15}
              color={Colors.success}
            />

            <Text style={styles.previewBadgeText}>
              Dashboard preview
            </Text>
          </View>

          <View style={styles.balanceCard}>
            <View style={styles.balanceTopRow}>
              <View>
                <Text style={styles.balanceLabel}>
                  Safe to spend
                </Text>

                <Text style={styles.balanceAmount}>
                  {formatCurrency(safeToSpend)}
                </Text>
              </View>

              <View style={styles.protectionBadge}>
                <Ionicons
                  name="shield-checkmark"
                  size={17}
                  color={Colors.success}
                />

                <Text style={styles.protectionText}>
                  Protected
                </Text>
              </View>
            </View>

            <Text style={styles.balanceDescription}>
              Available after your upcoming bills and current spending
              plan.
            </Text>

            <View style={styles.balanceDivider} />

            <View style={styles.balanceDetails}>
              <View style={styles.balanceDetail}>
                <Text style={styles.detailLabel}>
                  Bills protected
                </Text>

                <Text style={styles.detailValue}>
                  {formatCurrency(protectedBills)}
                </Text>
              </View>

              <View style={styles.detailDivider} />

              <View style={styles.balanceDetail}>
                <Text style={styles.detailLabel}>
                  Left this week
                </Text>

                <Text style={styles.detailValue}>
                  {formatCurrency(remainingThisWeek)}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.statusCard}>
            <View style={styles.statusIcon}>
              <Ionicons
                name="options-outline"
                size={20}
                color={Colors.primary}
              />
            </View>

            <View style={styles.statusCopy}>
              <Text style={styles.statusTitle}>
                Balanced protection is active
              </Text>

              <Text style={styles.statusDescription}>
                PauseSpend will step in when spending moves unusually
                fast or could affect your protected bills.
              </Text>
            </View>

            <Pressable
              accessibilityLabel="View protection settings"
              hitSlop={10}
              style={({ pressed }) => [
                styles.smallArrow,
                pressed && styles.pressed,
              ]}
            >
              <Ionicons
                name="chevron-forward"
                size={18}
                color={Colors.primary}
              />
            </Pressable>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionTitle}>
                  This week
                </Text>

                <Text style={styles.sectionDescription}>
                  Your flexible spending progress
                </Text>
              </View>

              <Text style={styles.progressPercent}>
                {weeklyProgress}%
              </Text>
            </View>

            <View style={styles.weeklyCard}>
              <View style={styles.weeklyTopRow}>
                <View>
                  <Text style={styles.weeklyAmount}>
                    {formatCurrency(weeklySpent)}
                  </Text>

                  <Text style={styles.weeklyCaption}>
                    spent of {formatCurrency(weeklyLimit)}
                  </Text>
                </View>

                <View style={styles.remainingBadge}>
                  <Text style={styles.remainingBadgeLabel}>
                    Remaining
                  </Text>

                  <Text style={styles.remainingBadgeValue}>
                    {formatCurrency(remainingThisWeek)}
                  </Text>
                </View>
              </View>

              <View style={styles.progressTrack}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${weeklyProgress}%`,
                    },
                  ]}
                />
              </View>

              <View style={styles.weeklyFooter}>
                <Ionicons
                  name="checkmark-circle-outline"
                  size={17}
                  color={Colors.success}
                />

                <Text style={styles.weeklyFooterText}>
                  Your bills are still fully protected.
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              Quick actions
            </Text>

            <View style={styles.quickGrid}>
              {quickActions.map((action) => (
                <Pressable
                  accessibilityRole="button"
                  key={action.id}
                  style={({ pressed }) => [
                    styles.quickCard,
                    pressed && styles.quickCardPressed,
                  ]}
                >
                  <View style={styles.quickIcon}>
                    <Ionicons
                      name={action.icon}
                      size={22}
                      color={Colors.primary}
                    />
                  </View>

                  <Text style={styles.quickTitle}>
                    {action.title}
                  </Text>

                  <Text style={styles.quickDescription}>
                    {action.description}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionTitle}>
                  Next protected bill
                </Text>

                <Text style={styles.sectionDescription}>
                  Money reserved and ready
                </Text>
              </View>

              <Pressable
                accessibilityRole="button"
                style={({ pressed }) => [
                  styles.viewAllButton,
                  pressed && styles.pressed,
                ]}
              >
                <Text style={styles.viewAllText}>
                  View bills
                </Text>
              </Pressable>
            </View>

            <View style={styles.billCard}>
              <View style={styles.billIcon}>
                <Ionicons
                  name="home-outline"
                  size={22}
                  color={Colors.primary}
                />
              </View>

              <View style={styles.billCopy}>
                <Text style={styles.billTitle}>Rent</Text>

                <Text style={styles.billDescription}>
                  Due September 3 · Shared with Lavanya
                </Text>
              </View>

              <View style={styles.billAmountArea}>
                <Text style={styles.billAmount}>
                  {formatCurrency(450)}
                </Text>

                <View style={styles.readyBadge}>
                  <Text style={styles.readyText}>Ready</Text>
                </View>
              </View>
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
              <Text style={styles.insightEyebrow}>
                WEEKLY INSIGHT
              </Text>

              <Text style={styles.insightTitle}>
                Groceries are your highest category
              </Text>

              <Text style={styles.insightDescription}>
                You have spent $22.48 on groceries this week. That is
                still within your current comfort zone.
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={18}
              color={Colors.success}
            />
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionTitle}>
                  Recent activity
                </Text>

                <Text style={styles.sectionDescription}>
                  Latest recorded spending
                </Text>
              </View>

              <Pressable
                accessibilityRole="button"
                style={({ pressed }) => [
                  styles.viewAllButton,
                  pressed && styles.pressed,
                ]}
              >
                <Text style={styles.viewAllText}>
                  View all
                </Text>
              </Pressable>
            </View>

            <View style={styles.activityCard}>
              {recentActivity.map((item, index) => (
                <View
                  key={item.id}
                  style={[
                    styles.activityRow,
                    index < recentActivity.length - 1 &&
                      styles.activityRowBorder,
                  ]}
                >
                  <View style={styles.activityIcon}>
                    <Ionicons
                      name={item.icon}
                      size={20}
                      color={Colors.primary}
                    />
                  </View>

                  <View style={styles.activityCopy}>
                    <Text style={styles.activityTitle}>
                      {item.title}
                    </Text>

                    <Text style={styles.activityDescription}>
                      {item.category} · {item.date}
                    </Text>
                  </View>

                  <Text style={styles.activityAmount}>
                    -{formatCurrency(item.amount)}
                  </Text>
                </View>
              ))}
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
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  brandArea: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  logo: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.md,
    backgroundColor: Colors.primary,
  },
  brand: {
    color: Colors.ink,
    fontSize: FontSize.subtitle,
    fontWeight: FontWeight.bold,
  },
  greeting: {
    color: Colors.inkSecondary,
    fontSize: FontSize.caption,
    marginTop: 2,
  },
  topActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  iconButton: {
    width: 42,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.pill,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  notificationDot: {
    position: "absolute",
    top: 9,
    right: 10,
    width: 7,
    height: 7,
    borderRadius: Radius.pill,
    backgroundColor: Colors.danger,
  },
  profileButton: {
    width: 42,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.pill,
    backgroundColor: Colors.primarySoft,
  },
  previewBadge: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    marginTop: Spacing.xl,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 6,
    borderRadius: Radius.pill,
    backgroundColor: Colors.primaryLight,
  },
  previewBadgeText: {
    color: Colors.success,
    fontSize: FontSize.caption,
    fontWeight: FontWeight.semibold,
  },
  balanceCard: {
    marginTop: Spacing.md,
    padding: Spacing.xl,
    borderRadius: Radius.xl,
    backgroundColor: Colors.primary,
    ...Shadow.card,
  },
  balanceTopRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: Spacing.md,
  },
  balanceLabel: {
    color: Colors.primarySoft,
    fontSize: FontSize.bodySmall,
    fontWeight: FontWeight.semibold,
  },
  balanceAmount: {
    color: Colors.white,
    fontSize: 42,
    fontWeight: FontWeight.bold,
    marginTop: Spacing.xs,
  },
  protectionBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 6,
    borderRadius: Radius.pill,
    backgroundColor: Colors.white,
  },
  protectionText: {
    color: Colors.success,
    fontSize: FontSize.caption,
    fontWeight: FontWeight.semibold,
  },
  balanceDescription: {
    maxWidth: 440,
    color: Colors.primarySoft,
    fontSize: FontSize.bodySmall,
    lineHeight: 20,
    marginTop: Spacing.sm,
  },
  balanceDivider: {
    height: 1,
    marginVertical: Spacing.lg,
    backgroundColor: "rgba(255,255,255,0.18)",
  },
  balanceDetails: {
    flexDirection: "row",
    alignItems: "center",
  },
  balanceDetail: {
    flex: 1,
  },
  detailDivider: {
    width: 1,
    height: 36,
    marginHorizontal: Spacing.lg,
    backgroundColor: "rgba(255,255,255,0.18)",
  },
  detailLabel: {
    color: Colors.primarySoft,
    fontSize: FontSize.caption,
  },
  detailValue: {
    color: Colors.white,
    fontSize: FontSize.body,
    fontWeight: FontWeight.bold,
    marginTop: 3,
  },
  statusCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    marginTop: Spacing.md,
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  statusIcon: {
    width: 42,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.md,
    backgroundColor: Colors.primarySoft,
  },
  statusCopy: {
    flex: 1,
  },
  statusTitle: {
    color: Colors.ink,
    fontSize: FontSize.bodySmall,
    fontWeight: FontWeight.semibold,
  },
  statusDescription: {
    color: Colors.inkSecondary,
    fontSize: FontSize.caption,
    lineHeight: 18,
    marginTop: 3,
  },
  smallArrow: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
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
  progressPercent: {
    color: Colors.success,
    fontSize: FontSize.body,
    fontWeight: FontWeight.bold,
  },
  weeklyCard: {
    padding: Spacing.xl,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
    ...Shadow.card,
  },
  weeklyTopRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  weeklyAmount: {
    color: Colors.ink,
    fontSize: FontSize.title,
    fontWeight: FontWeight.bold,
  },
  weeklyCaption: {
    color: Colors.inkSecondary,
    fontSize: FontSize.bodySmall,
    marginTop: 3,
  },
  remainingBadge: {
    alignItems: "flex-end",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.md,
    backgroundColor: Colors.primaryLight,
  },
  remainingBadgeLabel: {
    color: Colors.inkSecondary,
    fontSize: FontSize.caption,
  },
  remainingBadgeValue: {
    color: Colors.success,
    fontSize: FontSize.body,
    fontWeight: FontWeight.bold,
    marginTop: 2,
  },
  progressTrack: {
    height: 9,
    overflow: "hidden",
    marginTop: Spacing.xl,
    borderRadius: Radius.pill,
    backgroundColor: Colors.primarySoft,
  },
  progressFill: {
    height: "100%",
    borderRadius: Radius.pill,
    backgroundColor: Colors.success,
  },
  weeklyFooter: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    marginTop: Spacing.md,
  },
  weeklyFooterText: {
    color: Colors.inkSecondary,
    fontSize: FontSize.caption,
  },
  quickGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
    marginTop: Spacing.md,
  },
  quickCard: {
    width: "48.8%",
    minHeight: 125,
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  quickCardPressed: {
    opacity: 0.75,
    transform: [{ scale: 0.99 }],
  },
  quickIcon: {
    width: 42,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.md,
    backgroundColor: Colors.primarySoft,
  },
  quickTitle: {
    color: Colors.ink,
    fontSize: FontSize.bodySmall,
    fontWeight: FontWeight.semibold,
    marginTop: Spacing.sm,
  },
  quickDescription: {
    color: Colors.inkSecondary,
    fontSize: FontSize.caption,
    marginTop: 3,
  },
  viewAllButton: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 6,
  },
  viewAllText: {
    color: Colors.primary,
    fontSize: FontSize.bodySmall,
    fontWeight: FontWeight.semibold,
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
    width: 46,
    height: 46,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.md,
    backgroundColor: Colors.primarySoft,
  },
  billCopy: {
    flex: 1,
  },
  billTitle: {
    color: Colors.ink,
    fontSize: FontSize.body,
    fontWeight: FontWeight.semibold,
  },
  billDescription: {
    color: Colors.inkSecondary,
    fontSize: FontSize.caption,
    lineHeight: 18,
    marginTop: 3,
  },
  billAmountArea: {
    alignItems: "flex-end",
  },
  billAmount: {
    color: Colors.ink,
    fontSize: FontSize.body,
    fontWeight: FontWeight.bold,
  },
  readyBadge: {
    marginTop: Spacing.xs,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.pill,
    backgroundColor: Colors.primaryLight,
  },
  readyText: {
    color: Colors.success,
    fontSize: FontSize.caption,
    fontWeight: FontWeight.semibold,
  },
  insightCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: Spacing.md,
    marginTop: Spacing.xxl,
    padding: Spacing.xl,
    borderRadius: Radius.xl,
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
  insightEyebrow: {
    color: Colors.success,
    fontSize: FontSize.caption,
    fontWeight: FontWeight.bold,
    letterSpacing: 1.2,
  },
  insightTitle: {
    color: Colors.ink,
    fontSize: FontSize.body,
    fontWeight: FontWeight.semibold,
    marginTop: Spacing.xs,
  },
  insightDescription: {
    color: Colors.inkSecondary,
    fontSize: FontSize.bodySmall,
    lineHeight: 20,
    marginTop: Spacing.xs,
  },
  activityCard: {
    overflow: "hidden",
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  activityRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    padding: Spacing.md,
  },
  activityRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  activityIcon: {
    width: 42,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.md,
    backgroundColor: Colors.primarySoft,
  },
  activityCopy: {
    flex: 1,
  },
  activityTitle: {
    color: Colors.ink,
    fontSize: FontSize.bodySmall,
    fontWeight: FontWeight.semibold,
  },
  activityDescription: {
    color: Colors.inkSecondary,
    fontSize: FontSize.caption,
    marginTop: 3,
  },
  activityAmount: {
    color: Colors.ink,
    fontSize: FontSize.bodySmall,
    fontWeight: FontWeight.bold,
  },
  pressed: {
    opacity: 0.7,
  },
});