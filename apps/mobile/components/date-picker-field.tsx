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
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

type DatePickerFieldProps = {
  value: string;
  onChange: (value: string) => void;
  hasError?: boolean;
  label?: string;
  placeholder?: string;
};

const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function padNumber(value: number) {
  return value.toString().padStart(2, "0");
}

function formatDate(date: Date) {
  return `${padNumber(date.getMonth() + 1)}/${padNumber(
    date.getDate(),
  )}/${date.getFullYear()}`;
}

function parseDate(value: string) {
  const match = value.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);

  if (!match) {
    return null;
  }

  const month = Number(match[1]);
  const day = Number(match[2]);
  const year = Number(match[3]);
  const date = new Date(year, month - 1, day);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  return date;
}

function startOfDay(date: Date) {
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
  );
}

function datesAreEqual(firstDate: Date, secondDate: Date) {
  return (
    firstDate.getFullYear() === secondDate.getFullYear() &&
    firstDate.getMonth() === secondDate.getMonth() &&
    firstDate.getDate() === secondDate.getDate()
  );
}

export function DatePickerField({
  value,
  onChange,
  hasError = false,
  label = "Next income date",
  placeholder = "Choose a date",
}: DatePickerFieldProps) {
  const today = startOfDay(new Date());
  const savedDate = parseDate(value);
  const initialMonth = savedDate ?? today;

  const [isOpen, setIsOpen] = useState(false);
  const [visibleMonth, setVisibleMonth] = useState(
    new Date(
      initialMonth.getFullYear(),
      initialMonth.getMonth(),
      1,
    ),
  );

  const calendarDays = useMemo(() => {
    const year = visibleMonth.getFullYear();
    const month = visibleMonth.getMonth();
    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const days: Array<Date | null> = [];

    for (let index = 0; index < firstWeekday; index += 1) {
      days.push(null);
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      days.push(new Date(year, month, day));
    }

    while (days.length % 7 !== 0) {
      days.push(null);
    }

    return days;
  }, [visibleMonth]);

  const previousMonthIsDisabled =
    visibleMonth.getFullYear() === today.getFullYear() &&
    visibleMonth.getMonth() === today.getMonth();

  function openCalendar() {
    const dateToShow = savedDate ?? today;

    setVisibleMonth(
      new Date(
        dateToShow.getFullYear(),
        dateToShow.getMonth(),
        1,
      ),
    );

    setIsOpen(true);
  }

  function showPreviousMonth() {
    if (previousMonthIsDisabled) {
      return;
    }

    setVisibleMonth(
      (currentMonth) =>
        new Date(
          currentMonth.getFullYear(),
          currentMonth.getMonth() - 1,
          1,
        ),
    );
  }

  function showNextMonth() {
    setVisibleMonth(
      (currentMonth) =>
        new Date(
          currentMonth.getFullYear(),
          currentMonth.getMonth() + 1,
          1,
        ),
    );
  }

  function selectDate(date: Date) {
    if (startOfDay(date).getTime() < today.getTime()) {
      return;
    }

    onChange(formatDate(date));
    setIsOpen(false);
  }

  return (
    <>
      <Pressable
        accessibilityLabel={`Choose ${label.toLowerCase()}`}
        accessibilityRole="button"
        onPress={openCalendar}
        style={({ pressed }) => [
          styles.field,
          hasError && styles.fieldError,
          pressed && styles.fieldPressed,
        ]}
      >
        <Ionicons
          name="calendar-outline"
          size={20}
          color={Colors.inkSecondary}
        />

        <Text
          style={[
            styles.fieldText,
            !value && styles.placeholderText,
          ]}
        >
          {value || placeholder}
        </Text>

        <Ionicons
          name="chevron-down"
          size={18}
          color={Colors.inkMuted}
        />
      </Pressable>

      <Modal
        animationType="fade"
        onRequestClose={() => setIsOpen(false)}
        transparent
        visible={isOpen}
      >
        <View style={styles.overlay}>
          <Pressable
            accessibilityLabel="Close calendar"
            onPress={() => setIsOpen(false)}
            style={StyleSheet.absoluteFill}
          />

          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <View>
                <Text style={styles.modalEyebrow}>
                  {label.toUpperCase()}
                </Text>

                <Text style={styles.modalTitle}>
                  Choose a date
                </Text>
              </View>

              <Pressable
                accessibilityLabel="Close calendar"
                hitSlop={10}
                onPress={() => setIsOpen(false)}
                style={({ pressed }) => [
                  styles.closeButton,
                  pressed && styles.pressed,
                ]}
              >
                <Ionicons
                  name="close"
                  size={21}
                  color={Colors.ink}
                />
              </Pressable>
            </View>

            <View style={styles.monthHeader}>
              <Pressable
                accessibilityLabel="Previous month"
                disabled={previousMonthIsDisabled}
                onPress={showPreviousMonth}
                style={({ pressed }) => [
                  styles.monthButton,
                  previousMonthIsDisabled &&
                    styles.monthButtonDisabled,
                  pressed && styles.pressed,
                ]}
              >
                <Ionicons
                  name="chevron-back"
                  size={20}
                  color={
                    previousMonthIsDisabled
                      ? Colors.inkMuted
                      : Colors.primary
                  }
                />
              </Pressable>

              <Text style={styles.monthTitle}>
                {monthNames[visibleMonth.getMonth()]}{" "}
                {visibleMonth.getFullYear()}
              </Text>

              <Pressable
                accessibilityLabel="Next month"
                onPress={showNextMonth}
                style={({ pressed }) => [
                  styles.monthButton,
                  pressed && styles.pressed,
                ]}
              >
                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color={Colors.primary}
                />
              </Pressable>
            </View>

            <View style={styles.weekRow}>
              {weekDays.map((day) => (
                <View key={day} style={styles.dayColumn}>
                  <Text style={styles.weekDay}>{day}</Text>
                </View>
              ))}
            </View>

            <View style={styles.calendarGrid}>
              {calendarDays.map((date, index) => {
                if (!date) {
                  return (
                    <View
                      key={`empty-${index}`}
                      style={styles.dayColumn}
                    />
                  );
                }

                const isPast =
                  startOfDay(date).getTime() < today.getTime();

                const isToday = datesAreEqual(date, today);

                const isSelected =
                  savedDate !== null &&
                  datesAreEqual(date, savedDate);

                return (
                  <View
                    key={date.toISOString()}
                    style={styles.dayColumn}
                  >
                    <Pressable
                      accessibilityLabel={formatDate(date)}
                      accessibilityRole="button"
                      disabled={isPast}
                      onPress={() => selectDate(date)}
                      style={({ pressed }) => [
                        styles.dayButton,
                        isToday && styles.todayButton,
                        isSelected &&
                          styles.selectedDayButton,
                        pressed &&
                          !isPast &&
                          styles.pressed,
                      ]}
                    >
                      <Text
                        style={[
                          styles.dayText,
                          isPast && styles.pastDayText,
                          isToday && styles.todayText,
                          isSelected &&
                            styles.selectedDayText,
                        ]}
                      >
                        {date.getDate()}
                      </Text>
                    </Pressable>
                  </View>
                );
              })}
            </View>

            <View style={styles.modalFooter}>
              <Ionicons
                name="information-circle-outline"
                size={18}
                color={Colors.success}
              />

              <Text style={styles.footerText}>
                Past dates cannot be selected.
              </Text>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  field: {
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
  fieldError: {
    borderColor: Colors.danger,
  },
  fieldPressed: {
    borderColor: Colors.primary,
  },
  fieldText: {
    flex: 1,
    color: Colors.ink,
    fontSize: FontSize.body,
    fontWeight: FontWeight.medium,
  },
  placeholderText: {
    color: Colors.inkMuted,
    fontWeight: FontWeight.regular,
  },
  overlay: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: Spacing.xl,
    backgroundColor: "rgba(23, 33, 29, 0.45)",
  },
  modalCard: {
    width: "100%",
    maxWidth: 440,
    padding: Spacing.xl,
    borderRadius: Radius.xl,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadow.card,
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: Spacing.xl,
  },
  modalEyebrow: {
    color: Colors.success,
    fontSize: FontSize.caption,
    fontWeight: FontWeight.bold,
    letterSpacing: 1.4,
    marginBottom: Spacing.xs,
  },
  modalTitle: {
    color: Colors.ink,
    fontSize: FontSize.title,
    fontWeight: FontWeight.bold,
  },
  closeButton: {
    width: 38,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.pill,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  monthHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: Spacing.lg,
  },
  monthButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.pill,
    backgroundColor: Colors.primaryLight,
  },
  monthButtonDisabled: {
    opacity: 0.4,
  },
  monthTitle: {
    color: Colors.ink,
    fontSize: FontSize.body,
    fontWeight: FontWeight.bold,
  },
  weekRow: {
    flexDirection: "row",
    marginBottom: Spacing.xs,
  },
  calendarGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  dayColumn: {
    width: "14.2857%",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 3,
  },
  weekDay: {
    color: Colors.inkMuted,
    fontSize: FontSize.caption,
    fontWeight: FontWeight.semibold,
  },
  dayButton: {
    width: 38,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.pill,
  },
  todayButton: {
    borderWidth: 1,
    borderColor: Colors.success,
  },
  selectedDayButton: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  dayText: {
    color: Colors.ink,
    fontSize: FontSize.bodySmall,
    fontWeight: FontWeight.medium,
  },
  pastDayText: {
    color: Colors.border,
  },
  todayText: {
    color: Colors.success,
    fontWeight: FontWeight.bold,
  },
  selectedDayText: {
    color: Colors.white,
    fontWeight: FontWeight.bold,
  },
  modalFooter: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    marginTop: Spacing.lg,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.divider,
  },
  footerText: {
    color: Colors.inkSecondary,
    fontSize: FontSize.caption,
  },
  pressed: {
    opacity: 0.7,
  },
});