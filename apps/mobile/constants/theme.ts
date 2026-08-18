export const Colors = {
  background: "#F6F4EF",
  surface: "#FFFFFF",
  surfaceSoft: "#ECEFE8",

  ink: "#17211D",
  inkSecondary: "#5F6A64",
  inkMuted: "#8A938E",

  primary: "#173F35",
  primarySoft: "#DCE7DF",
  primaryLight: "#EFF5F1",

  success: "#35715D",
  warning: "#C78B3D",
  danger: "#B85C50",

  border: "#E2E3DE",
  divider: "#ECECE7",

  white: "#FFFFFF",
  black: "#000000",
  transparent: "transparent",
} as const;

export const Spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 40,
  section: 48,
} as const;

export const Radius = {
  sm: 10,
  md: 16,
  lg: 22,
  xl: 28,
  pill: 999,
} as const;

export const FontSize = {
  caption: 12,
  bodySmall: 14,
  body: 16,
  subtitle: 18,
  title: 24,
  displaySmall: 32,
  display: 42,
} as const;

export const FontWeight = {
  regular: "400",
  medium: "500",
  semibold: "600",
  bold: "700",
} as const;

export const Shadow = {
  card: {
    shadowColor: Colors.black,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.06,
    shadowRadius: 20,
    elevation: 3,
  },
} as const;