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

type SettingItem = {
  id: string;
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  badge?: string;
};

const planningSettings: SettingItem[] = [
  {
    id: "income",
    title: "Income plan",
    description: "Pay schedule and available income",
    icon: "wallet-outline",
  },
  {
    id: "bills",
    title: "Protected bills",
    description: "Bills included in safe-to-spend",
    icon: "receipt-outline",
    badge: "4 active",
  },
  {
    id: "limits",
    title: "Spending comfort zone",
    description: "Weekly flexible spending target",
    icon: "speedometer-outline",
    badge: "$50/week",
  },
];

const protectionSettings: SettingItem[] = [
  {
    id: "style",
    title: "Protection style",
    description: "Control when PauseSpend steps in",
    icon: "shield-checkmark-outline",
    badge: "Balanced",
  },
  {
    id: "notifications",
    title: "Notifications",
    description: "Spending alerts and bill reminders",
    icon: "notifications-outline",
  },
  {
    id: "pause",
    title: "Pause preferences",
    description: "Customize purchase check-ins",
    icon: "options-outline",
  },
];

const connectionSettings: SettingItem[] = [
  {
    id: "accounts",
    title: "Connected accounts",
    description: "Banks and payment accounts",
    icon: "business-outline",
    badge: "Not connected",
  },
  {
    id: "utilities",
    title: "Bill connections",
    description: "Utility providers and subscriptions",
    icon: "flash-outline",
    badge: "Optional",
  },
  {
    id: "privacy",
    title: "Privacy and data",
    description: "Permissions, storage and exports",
    icon: "lock-closed-outline",
  },
];

function SettingsSection({
  title,
  items,
}: {
  title: string;
  items: SettingItem[];
}) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>

      <View style={styles.settingsCard}>
        {items.map((item, index) => (
          <Pressable
            accessibilityRole="button"
            key={item.id}
            style={({ pressed }) => [
              styles.settingRow,
              index < items.length - 1 && styles.settingBorder,
              pressed && styles.settingPressed,
            ]}
          >
            <View style={styles.settingIcon}>
              <Ionicons
                name={item.icon}
                size={21}
                color={Colors.primary}
              />
            </View>

            <View style={styles.settingCopy}>
              <Text style={styles.settingTitle}>
                {item.title}
              </Text>

              <Text style={styles.settingDescription}>
                {item.description}
              </Text>
            </View>

            <View style={styles.settingRight}>
              {item.badge ? (
                <Text style={styles.settingBadge}>
                  {item.badge}
                </Text>
              ) : null}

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
  );
}

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.page}>
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>Profile</Text>

              <Text style={styles.subtitle}>
                Your plan, protection and preferences.
              </Text>
            </View>

            <Pressable
              accessibilityLabel="App settings"
              style={({ pressed }) => [
                styles.headerButton,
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

          <View style={styles.profileCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>C</Text>
            </View>

            <View style={styles.profileCopy}>
              <Text style={styles.profileName}>
                Cherisha
              </Text>

              <Text style={styles.profileEmail}>
                PauseSpend preview account
              </Text>

              <View style={styles.planBadge}>
                <Ionicons
                  name="shield-checkmark"
                  size={14}
                  color={Colors.success}
                />

                <Text style={styles.planBadgeText}>
                  Balanced protection
                </Text>
              </View>
            </View>

            <Pressable
              accessibilityLabel="Edit profile"
              style={({ pressed }) => [
                styles.editButton,
                pressed && styles.pressed,
              ]}
            >
              <Ionicons
                name="pencil-outline"
                size={18}
                color={Colors.primary}
              />
            </Pressable>
          </View>

          <View style={styles.overviewCard}>
            <View style={styles.overviewItem}>
              <Text style={styles.overviewLabel}>
                Weekly limit
              </Text>

              <Text style={styles.overviewValue}>
                $50
              </Text>
            </View>

            <View style={styles.overviewDivider} />

            <View style={styles.overviewItem}>
              <Text style={styles.overviewLabel}>
                Protected bills
              </Text>

              <Text style={styles.overviewValue}>
                $450
              </Text>
            </View>

            <View style={styles.overviewDivider} />

            <View style={styles.overviewItem}>
              <Text style={styles.overviewLabel}>
                Household
              </Text>

              <Text style={styles.overviewValue}>
                4
              </Text>
            </View>
          </View>

          <SettingsSection
            title="Money plan"
            items={planningSettings}
          />

          <SettingsSection
            title="PauseSpend protection"
            items={protectionSettings}
          />

          <SettingsSection
            title="Connections and privacy"
            items={connectionSettings}
          />

          <View style={styles.securityCard}>
            <View style={styles.securityIcon}>
              <Ionicons
                name="lock-closed-outline"
                size={22}
                color={Colors.success}
              />
            </View>

            <View style={styles.securityCopy}>
              <Text style={styles.securityTitle}>
                You control your connections
              </Text>

              <Text style={styles.securityDescription}>
                Bank accounts, utility providers and shared data will
                never be connected without your permission.
              </Text>
            </View>
          </View>

          <Pressable
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.helpButton,
              pressed && styles.pressed,
            ]}
          >
            <Ionicons
              name="help-circle-outline"
              size={21}
              color={Colors.primary}
            />

            <Text style={styles.helpButtonText}>
              Help and support
            </Text>

            <Ionicons
              name="chevron-forward"
              size={17}
              color={Colors.inkMuted}
            />
          </Pressable>

          <Pressable
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.signOutButton,
              pressed && styles.pressed,
            ]}
          >
            <Ionicons
              name="log-out-outline"
              size={20}
              color={Colors.danger}
            />

            <Text style={styles.signOutText}>
              Sign out
            </Text>
          </Pressable>

          <Text style={styles.versionText}>
            PauseSpend preview · Version 1.0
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
  headerButton: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.pill,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    marginTop: Spacing.xl,
    padding: Spacing.xl,
    borderRadius: Radius.xl,
    backgroundColor: Colors.primary,
    ...Shadow.card,
  },
  avatar: {
    width: 62,
    height: 62,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.pill,
    backgroundColor: Colors.white,
  },
  avatarText: {
    color: Colors.primary,
    fontSize: FontSize.title,
    fontWeight: FontWeight.bold,
  },
  profileCopy: {
    flex: 1,
  },
  profileName: {
    color: Colors.white,
    fontSize: FontSize.subtitle,
    fontWeight: FontWeight.bold,
  },
  profileEmail: {
    color: Colors.primarySoft,
    fontSize: FontSize.caption,
    marginTop: 3,
  },
  planBadge: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: Spacing.sm,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 5,
    borderRadius: Radius.pill,
    backgroundColor: Colors.white,
  },
  planBadgeText: {
    color: Colors.success,
    fontSize: FontSize.caption,
    fontWeight: FontWeight.semibold,
  },
  editButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.pill,
    backgroundColor: Colors.white,
  },
  overviewCard: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: Spacing.md,
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  overviewItem: {
    flex: 1,
    alignItems: "center",
  },
  overviewDivider: {
    width: 1,
    height: 38,
    backgroundColor: Colors.divider,
  },
  overviewLabel: {
    color: Colors.inkSecondary,
    fontSize: FontSize.caption,
    textAlign: "center",
  },
  overviewValue: {
    color: Colors.ink,
    fontSize: FontSize.body,
    fontWeight: FontWeight.bold,
    marginTop: 4,
  },
  section: {
    marginTop: Spacing.xxl,
  },
  sectionTitle: {
    color: Colors.ink,
    fontSize: FontSize.subtitle,
    fontWeight: FontWeight.bold,
    marginBottom: Spacing.md,
  },
  settingsCard: {
    overflow: "hidden",
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
    ...Shadow.card,
  },
  settingRow: {
    minHeight: 76,
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    padding: Spacing.md,
  },
  settingBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  settingPressed: {
    backgroundColor: Colors.primaryLight,
  },
  settingIcon: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.md,
    backgroundColor: Colors.primarySoft,
  },
  settingCopy: {
    flex: 1,
  },
  settingTitle: {
    color: Colors.ink,
    fontSize: FontSize.bodySmall,
    fontWeight: FontWeight.semibold,
  },
  settingDescription: {
    color: Colors.inkSecondary,
    fontSize: FontSize.caption,
    lineHeight: 18,
    marginTop: 3,
  },
  settingRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  settingBadge: {
    maxWidth: 105,
    color: Colors.success,
    fontSize: FontSize.caption,
    fontWeight: FontWeight.semibold,
    textAlign: "right",
  },
  securityCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: Spacing.md,
    marginTop: Spacing.xxl,
    padding: Spacing.md,
    borderRadius: Radius.md,
    backgroundColor: Colors.primaryLight,
  },
  securityIcon: {
    width: 42,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.md,
    backgroundColor: Colors.surface,
  },
  securityCopy: {
    flex: 1,
  },
  securityTitle: {
    color: Colors.ink,
    fontSize: FontSize.bodySmall,
    fontWeight: FontWeight.semibold,
  },
  securityDescription: {
    color: Colors.inkSecondary,
    fontSize: FontSize.caption,
    lineHeight: 18,
    marginTop: 3,
  },
  helpButton: {
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    marginTop: Spacing.xl,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  helpButtonText: {
    flex: 1,
    color: Colors.ink,
    fontSize: FontSize.bodySmall,
    fontWeight: FontWeight.semibold,
  },
  signOutButton: {
    minHeight: 52,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.xs,
    marginTop: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  signOutText: {
    color: Colors.danger,
    fontSize: FontSize.bodySmall,
    fontWeight: FontWeight.semibold,
  },
  versionText: {
    color: Colors.inkMuted,
    fontSize: FontSize.caption,
    marginTop: Spacing.md,
    textAlign: "center",
  },
  pressed: {
    opacity: 0.7,
  },
});