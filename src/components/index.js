import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { typography, spacing, borderRadius, shadows } from '../utils/typography';

export const Button = ({
  onPress,
  title,
  variant = 'primary', // primary, secondary, outline, text
  size = 'md', // sm, md, lg
  disabled = false,
  style,
  textStyle,
  icon,
  iconPosition = 'left',
  loading = false,
  ...props
}) => {
  const { colors } = useTheme();

  const sizeStyles = {
    sm: {
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.md,
      minHeight: 36,
    },
    md: {
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.lg,
      minHeight: 44,
    },
    lg: {
      paddingVertical: spacing.lg,
      paddingHorizontal: spacing.xl,
      minHeight: 52,
    },
  };

  const variantStyles = {
    primary: {
      backgroundColor: colors.accent,
      borderWidth: 0,
    },
    secondary: {
      backgroundColor: colors.secondary,
      borderWidth: 1,
      borderColor: colors.border,
    },
    outline: {
      backgroundColor: 'transparent',
      borderWidth: 2,
      borderColor: colors.accent,
    },
    text: {
      backgroundColor: 'transparent',
      borderWidth: 0,
    },
  };

  const textColorStyles = {
    primary: colors.primary,
    secondary: colors.text,
    outline: colors.accent,
    text: colors.accent,
  };

  const styles = StyleSheet.create({
    button: {
      ...sizeStyles[size],
      ...variantStyles[variant],
      ...shadows.sm,
      borderRadius: borderRadius.md,
      alignItems: 'center',
      justifyContent: 'center',
      opacity: disabled ? 0.5 : 1,
      flexDirection: 'row',
    },
    text: {
      color: textColorStyles[variant],
      fontWeight: '600',
      fontSize: size === 'lg' ? 16 : size === 'sm' ? 12 : 14,
    },
  });

  return (
    <TouchableOpacity
      style={[styles.button, style]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
      {...props}
    >
      {icon && iconPosition === 'left' && icon}
      <Text style={[styles.text, textStyle]}>{title}</Text>
      {icon && iconPosition === 'right' && icon}
    </TouchableOpacity>
  );
};

export const Card = ({
  children,
  style,
  variant = 'elevated', // elevated, outlined, filled
  onPress,
  disabled = false,
  ...props
}) => {
  const { colors } = useTheme();

  const variantStyles = {
    elevated: {
      backgroundColor: colors.secondary,
      ...shadows.md,
      borderWidth: 0,
    },
    outlined: {
      backgroundColor: colors.primary,
      borderWidth: 1,
      borderColor: colors.border,
      ...shadows.sm,
    },
    filled: {
      backgroundColor: colors.secondary,
      borderWidth: 0,
    },
  };

  const styles = StyleSheet.create({
    card: {
      ...variantStyles[variant],
      borderRadius: borderRadius.lg,
      overflow: 'hidden',
      opacity: disabled ? 0.6 : 1,
    },
  });

  if (onPress) {
    return (
      <TouchableOpacity
        style={[styles.card, style]}
        onPress={onPress}
        disabled={disabled}
        activeOpacity={0.8}
        {...props}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return (
    <View style={[styles.card, style]} {...props}>
      {children}
    </View>
  );
};

export const TextField = ({
  placeholder,
  value,
  onChangeText,
  multiline = false,
  numberOfLines = 1,
  style,
  error,
  label,
  ...props
}) => {
  const { colors } = useTheme();

  const styles = StyleSheet.create({
    container: {
      marginBottom: spacing.md,
    },
    label: {
      ...typography.labelMedium,
      color: colors.text,
      marginBottom: spacing.sm,
    },
    input: {
      ...typography.bodyMedium,
      backgroundColor: colors.secondary,
      borderWidth: 1,
      borderColor: error ? '#e74c3c' : colors.border,
      borderRadius: borderRadius.md,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.md,
      color: colors.text,
      minHeight: multiline ? 100 : 44,
    },
    error: {
      ...typography.labelSmall,
      color: '#e74c3c',
      marginTop: spacing.sm,
    },
  });

  return (
    <View style={[styles.container, style]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View>
        {/* TextInput component would go here - for now using platform-specific input */}
      </View>
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
};

export const Badge = ({
  text,
  variant = 'primary', // primary, secondary, success, warning, error
  size = 'md', // sm, md, lg
  style,
}) => {
  const { colors } = useTheme();

  const variantColors = {
    primary: colors.accent,
    secondary: colors.secondary,
    success: '#27ae60',
    warning: '#f39c12',
    error: '#e74c3c',
  };

  const sizeStyles = {
    sm: {
      paddingHorizontal: spacing.sm,
      paddingVertical: 2,
      fontSize: 10,
    },
    md: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      fontSize: 12,
    },
    lg: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      fontSize: 14,
    },
  };

  const styles = StyleSheet.create({
    badge: {
      backgroundColor: variantColors[variant],
      borderRadius: borderRadius.round,
      paddingHorizontal: sizeStyles[size].paddingHorizontal,
      paddingVertical: sizeStyles[size].paddingVertical,
      alignSelf: 'flex-start',
    },
    text: {
      color: '#fff',
      fontWeight: '600',
      fontSize: sizeStyles[size].fontSize,
    },
  });

  return (
    <View style={[styles.badge, style]}>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
};

export const Rating = ({ rating = 0, size = 'md', style }) => {
  const { colors } = useTheme();

  const sizes = {
    sm: 12,
    md: 16,
    lg: 24,
  };

  const starSize = sizes[size];

  const styles = StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    stars: {
      flexDirection: 'row',
      marginRight: spacing.sm,
    },
    star: {
      marginRight: 2,
    },
  });

  const renderStars = () => {
    return [...Array(5)].map((_, i) => (
      <Text key={i} style={styles.star}>
        {i < Math.floor(rating) ? '★' : '☆'}
      </Text>
    ));
  };

  return (
    <View style={[styles.container, style]}>
      <View style={styles.stars}>{renderStars()}</View>
      <Text style={{ fontSize: 12, color: colors.textSecondary }}>{rating.toFixed(1)}</Text>
    </View>
  );
};

export const Chip = ({
  label,
  onPress,
  selected = false,
  style,
  variant = 'filled', // filled, outlined
}) => {
  const { colors } = useTheme();

  const styles = StyleSheet.create({
    chip: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: borderRadius.round,
      backgroundColor: selected ? colors.accent : colors.secondary,
      borderWidth: variant === 'outlined' ? 1 : 0,
      borderColor: colors.border,
      marginRight: spacing.sm,
      marginBottom: spacing.sm,
    },
    text: {
      color: selected ? '#fff' : colors.text,
      fontWeight: '600',
      fontSize: 12,
    },
  });

  return (
    <TouchableOpacity style={[styles.chip, style]} onPress={onPress} activeOpacity={0.7}>
      <Text style={styles.text}>{label}</Text>
    </TouchableOpacity>
  );
};

export const Divider = ({ style, vertical = false }) => {
  const { colors } = useTheme();

  const styles = StyleSheet.create({
    horizontal: {
      height: 1,
      backgroundColor: colors.border,
      width: '100%',
    },
    vertical: {
      width: 1,
      backgroundColor: colors.border,
      height: '100%',
    },
  });

  return <View style={[vertical ? styles.vertical : styles.horizontal, style]} />;
};

export const LoadingSkeletons = {
  Card: ({ style }) => {
    const { colors } = useTheme();
    return (
      <View
        style={[
          {
            backgroundColor: colors.secondary,
            height: 200,
            borderRadius: borderRadius.lg,
            opacity: 0.6,
          },
          style,
        ]}
      />
    );
  },

  Text: ({ width = '100%', height = 12, style }) => {
    const { colors } = useTheme();
    return (
      <View
        style={[
          {
            backgroundColor: colors.secondary,
            width,
            height,
            borderRadius: borderRadius.sm,
            opacity: 0.6,
            marginBottom: spacing.md,
          },
          style,
        ]}
      />
    );
  },
};
