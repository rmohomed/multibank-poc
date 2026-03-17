import React from 'react';
import { StyleSheet, View } from 'react-native';

import { useAppTheme } from '../index';
import { Text } from './Text';

type Props = {
  label: string;
};

export function Tag({ label }: Props) {
  const {
    theme: { colors, tokens },
  } = useAppTheme();

  return (
    <View
      style={[
        styles.tag,
        {
          borderColor: colors.primary,
          borderRadius: tokens.radii.pill,
          paddingHorizontal: tokens.spacing.md,
          paddingVertical: tokens.spacing.xs,
        },
      ]}>
      <Text style={{ color: colors.primary, fontWeight: '600' }}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: {
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
});

