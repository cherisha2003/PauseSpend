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
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const benefits = [
  {
    icon: "shield-checkmark-outline" as const,
    title: "Protect what matters first",
    description: "Bills and savings are reserved before spending money.",
  },
  {
    icon: "pause-circle-outline" as const,
    title: "Pause without the lecture",
    description: "Get one useful check when a purchase looks unusual.",
  },
  {
    icon: "sparkles-outline" as const,
    title: "Learn from your patterns",
    description: "Understand where your money goes and what changes.",
  },
];

export default function WelcomeScreen() {
  const { width } = useWindowDimensions();
  const isWide = width >= 900;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          isWide && styles.scrollContentWide,
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.page, isWide && styles.pageWide]}>
          <View style={[styles.hero, isWide && styles.heroWide]}>
            <View style={styles.copyColumn}>
              <View style={styles.brand}>
                <View style={styles.brandMark}>
                  <Text style={styles.brandMarkText}>P</Text>
                </View>

                <Text style={styles.brandName}>PauseSpend</Text>
              </View>

              <View>
                <Text style={styles.eyebrow}>MINDFUL MONEY, MADE PERSONAL</Text>

                <Text style={styles.title}>
                  Know what’s safe{"\n"}before you spend.
                </Text>

                <Text style={styles.subtitle}>
                  PauseSpend protects upcoming bills, learns your spending
                  habits and gives you a quick check when it actually matters.
                </Text>
              </View>

              <Pressable
                accessibilityRole="button"
                onPress={() => router.push("/setup")}
                style={({ pressed }) => [
                  styles.primaryButton,
                  pressed && styles.buttonPressed,
                ]}
              >
                <Text style={styles.primaryButtonText}>Build my money plan</Text>
                <Ionicons
                  color={Colors.white}
                  name="arrow-forward"
                  size={19}
                />
              </Pressable>

              <View style={styles.privacyNote}>
                <Ionicons
                  color={Colors.success}
                  name="lock-closed-outline"
                  size={16}
                />
                <Text style={styles.privacyText}>
                  Private by design. You control what is connected.
                </Text>
              </View>
            </View>

            <View style={styles.previewColumn}>
              <View style={styles.previewGlow} />

              <View style={styles.previewCard}>
                <View style={styles.previewHeader}>
                  <View>
                    <Text style={styles.previewLabel}>SAFE TO SPEND</Text>
                    <Text style={styles.previewAmount}>$286</Text>
                  </View>

                  <View style={styles.statusBadge}>
                    <View style={styles.statusDot} />
                    <Text style={styles.statusText}>On track</Text>
                  </View>
                </View>

                <View style={styles.progressTrack}>
                  <View style={styles.progressFill} />
                </View>

                <View style={styles.previewMeta}>
                  <Text style={styles.previewMuted}>Until August 31</Text>
                  <Text style={styles.previewStrong}>$20.43/day</Text>
                </View>

                <View style={styles.divider} />

                <Text style={styles.upcomingLabel}>PROTECTED NEXT</Text>

                <View style={styles.billRow}>
                  <View style={styles.billIcon}>
                    <Ionicons
                      color={Colors.primary}
                      name="flash-outline"
                      size={19}
                    />
                  </View>

                  <View style={styles.billDetails}>
                    <Text style={styles.billName}>Electricity</Text>
                    <Text style={styles.billDate}>Due in 4 days</Text>
                  </View>

                  <Text style={styles.billAmount}>$76</Text>
                </View>

                <View style={styles.pauseCard}>
                  <View style={styles.pauseIcon}>
                    <Ionicons
                      color={Colors.warning}
                      name="sparkles"
                      size={18}
                    />
                  </View>

                  <View style={styles.pauseCopy}>
                    <Text style={styles.pauseTitle}>Quick money check</Text>
                    <Text style={styles.pauseText}>
                      This purchase is higher than your usual grocery trip.
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </View>

          <View style={styles.benefits}>
            {benefits.map((benefit) => (
              <View key={benefit.title} style={styles.benefit}>
                <View style={styles.benefitIcon}>
                  <Ionicons
                    color={Colors.primary}
                    name={benefit.icon}
                    size={21}
                  />
                </View>

                <View style={styles.benefitText}>
                  <Text style={styles.benefitTitle}>{benefit.title}</Text>
                  <Text style={styles.benefitDescription}>
                    {benefit.description}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    flexGrow: 1,
  },
  scrollContentWide: {
    justifyContent: "center",
  },
  page: {
    alignSelf: "center",
    maxWidth: 1180,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.xl,
    width: "100%",
  },
  pageWide: {
    paddingVertical: Spacing.section,
  },
  hero: {
    gap: Spacing.xxxl,
  },
  heroWide: {
    alignItems: "center",
    flexDirection: "row",
    gap: 72,
  },
  copyColumn: {
    flex: 1,
    gap: Spacing.xxxl,
  },
  brand: {
    alignItems: "center",
    flexDirection: "row",
    gap: Spacing.sm,
  },
  brandMark: {
    alignItems: "center",
    backgroundColor: Colors.primary,
    borderBottomLeftRadius: Radius.sm,
    borderBottomRightRadius: Radius.pill,
    borderTopLeftRadius: Radius.pill,
    borderTopRightRadius: Radius.pill,
    height: 38,
    justifyContent: "center",
    width: 38,
  },
  brandMarkText: {
    color: Colors.white,
    fontSize: FontSize.subtitle,
    fontWeight: FontWeight.bold,
  },
  brandName: {
    color: Colors.ink,
    fontSize: FontSize.subtitle,
    fontWeight: FontWeight.bold,
  },
  eyebrow: {
    color: Colors.success,
    fontSize: FontSize.caption,
    fontWeight: FontWeight.bold,
    letterSpacing: 1.5,
    marginBottom: Spacing.md,
  },
  title: {
    color: Colors.ink,
    fontSize: FontSize.display,
    fontWeight: FontWeight.bold,
    letterSpacing: -1.5,
    lineHeight: 49,
  },
  subtitle: {
    color: Colors.inkSecondary,
    fontSize: FontSize.body,
    lineHeight: 25,
    marginTop: Spacing.lg,
    maxWidth: 510,
  },
  primaryButton: {
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    flexDirection: "row",
    gap: Spacing.sm,
    justifyContent: "center",
    minHeight: 56,
    paddingHorizontal: Spacing.xl,
  },
  primaryButtonText: {
    color: Colors.white,
    fontSize: FontSize.body,
    fontWeight: FontWeight.semibold,
  },
  buttonPressed: {
    opacity: 0.82,
    transform: [{ scale: 0.99 }],
  },
  privacyNote: {
    alignItems: "center",
    flexDirection: "row",
    gap: Spacing.xs,
  },
  privacyText: {
    color: Colors.inkMuted,
    fontSize: FontSize.caption,
  },
  previewColumn: {
    flex: 1,
    position: "relative",
  },
  previewGlow: {
    backgroundColor: Colors.primarySoft,
    borderRadius: Radius.pill,
    height: 270,
    left: "8%",
    opacity: 0.8,
    position: "absolute",
    top: "8%",
    width: "84%",
  },
  previewCard: {
    ...Shadow.card,
    backgroundColor: Colors.surface,
    borderColor: Colors.border,
    borderRadius: Radius.xl,
    borderWidth: 1,
    padding: Spacing.xl,
    width: "100%",
  },
  previewHeader: {
    alignItems: "flex-start",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  previewLabel: {
    color: Colors.inkMuted,
    fontSize: FontSize.caption,
    fontWeight: FontWeight.bold,
    letterSpacing: 1.3,
  },
  previewAmount: {
    color: Colors.ink,
    fontSize: FontSize.display,
    fontWeight: FontWeight.bold,
    letterSpacing: -1.5,
    marginTop: Spacing.xs,
  },
  statusBadge: {
    alignItems: "center",
    backgroundColor: Colors.primaryLight,
    borderRadius: Radius.pill,
    flexDirection: "row",
    gap: 6,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
  },
  statusDot: {
    backgroundColor: Colors.success,
    borderRadius: Radius.pill,
    height: 7,
    width: 7,
  },
  statusText: {
    color: Colors.success,
    fontSize: FontSize.caption,
    fontWeight: FontWeight.semibold,
  },
  progressTrack: {
    backgroundColor: Colors.surfaceSoft,
    borderRadius: Radius.pill,
    height: 8,
    marginTop: Spacing.xl,
    overflow: "hidden",
  },
  progressFill: {
    backgroundColor: Colors.success,
    borderRadius: Radius.pill,
    height: "100%",
    width: "68%",
  },
  previewMeta: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: Spacing.sm,
  },
  previewMuted: {
    color: Colors.inkMuted,
    fontSize: FontSize.caption,
  },
  previewStrong: {
    color: Colors.ink,
    fontSize: FontSize.caption,
    fontWeight: FontWeight.semibold,
  },
  divider: {
    backgroundColor: Colors.divider,
    height: 1,
    marginVertical: Spacing.xl,
  },
  upcomingLabel: {
    color: Colors.inkMuted,
    fontSize: FontSize.caption,
    fontWeight: FontWeight.bold,
    letterSpacing: 1.2,
    marginBottom: Spacing.md,
  },
  billRow: {
    alignItems: "center",
    flexDirection: "row",
  },
  billIcon: {
    alignItems: "center",
    backgroundColor: Colors.primaryLight,
    borderRadius: Radius.md,
    height: 44,
    justifyContent: "center",
    width: 44,
  },
  billDetails: {
    flex: 1,
    marginLeft: Spacing.sm,
  },
  billName: {
    color: Colors.ink,
    fontSize: FontSize.bodySmall,
    fontWeight: FontWeight.semibold,
  },
  billDate: {
    color: Colors.inkMuted,
    fontSize: FontSize.caption,
    marginTop: 2,
  },
  billAmount: {
    color: Colors.ink,
    fontSize: FontSize.body,
    fontWeight: FontWeight.bold,
  },
  pauseCard: {
    backgroundColor: "#F8EEE6",
    borderRadius: Radius.lg,
    flexDirection: "row",
    gap: Spacing.sm,
    marginTop: Spacing.xl,
    padding: Spacing.md,
  },
  pauseIcon: {
    alignItems: "center",
    backgroundColor: Colors.surface,
    borderRadius: Radius.sm,
    height: 36,
    justifyContent: "center",
    width: 36,
  },
  pauseCopy: {
    flex: 1,
  },
  pauseTitle: {
    color: Colors.ink,
    fontSize: FontSize.bodySmall,
    fontWeight: FontWeight.semibold,
  },
  pauseText: {
    color: Colors.inkSecondary,
    fontSize: FontSize.caption,
    lineHeight: 18,
    marginTop: 3,
  },
  benefits: {
    borderTopColor: Colors.border,
    borderTopWidth: 1,
    gap: Spacing.lg,
    marginTop: Spacing.section,
    paddingTop: Spacing.xl,
  },
  benefit: {
    alignItems: "center",
    flexDirection: "row",
    gap: Spacing.md,
  },
  benefitIcon: {
    alignItems: "center",
    backgroundColor: Colors.primarySoft,
    borderRadius: Radius.md,
    height: 44,
    justifyContent: "center",
    width: 44,
  },
  benefitText: {
    flex: 1,
  },
  benefitTitle: {
    color: Colors.ink,
    fontSize: FontSize.bodySmall,
    fontWeight: FontWeight.semibold,
  },
  benefitDescription: {
    color: Colors.inkMuted,
    fontSize: FontSize.caption,
    lineHeight: 18,
    marginTop: 2,
  },
});