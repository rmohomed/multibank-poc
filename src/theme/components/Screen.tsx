import React, { PropsWithChildren } from 'react';
import { SafeAreaView, StyleSheet, ViewStyle } from 'react-native';

import { useAppTheme } from '../index';

type Props = PropsWithChildren<{
  style?: ViewStyle;
}>;

export function Screen({ children, style }: Props) {
  const {
    theme: { colors, tokens },
  } = useAppTheme();

  return (
    <SafeAreaView
      style={[
        styles.base,
        {
          backgroundColor: colors.background,
          padding: tokens.spacing.lg,
        },
        style,
      ]}>
      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  base: {
    flex: 1,
  },
});

