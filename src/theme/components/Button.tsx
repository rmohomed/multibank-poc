import React from 'react';
import {
  ActivityIndicator,
  GestureResponderEvent,
  Pressable,
  PressableProps,
  StyleProp,
  StyleSheet,
  Text,
  ViewStyle,
} from 'react-native';

import { useAppTheme } from '../index';

type Props = Omit<PressableProps, 'style'> & {
  label: string;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function Button({ label, loading, style, disabled, onPress, ...rest }: Props) {
  const {
    theme: { colors, tokens },
  } = useAppTheme();

  const handlePress = (event: GestureResponderEvent) => {
    if (loading || disabled) {
      return;
    }

    onPress?.(event);
  };

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor: disabled ? colors.muted : colors.primary,
          opacity: pressed || loading ? 0.8 : 1,
          borderRadius: tokens.radii.pill,
          paddingVertical: tokens.spacing.md,
          paddingHorizontal: tokens.spacing.lg,
        },
        style,
      ]}
      {...rest}>
      {loading ? (
        <ActivityIndicator color={colors.background} />
      ) : (
        <Text
          style={{
            color: colors.background,
            fontSize: tokens.typography.body.fontSize,
            fontWeight: tokens.typography.body.fontWeight,
          }}>
          {label}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

