import React, { PropsWithChildren } from 'react';
import { Text as RNText, TextStyle } from 'react-native';

import { useAppTheme } from '../index';

type Variant = 'heading' | 'title' | 'body' | 'caption';

type Props = PropsWithChildren<{
  variant?: Variant;
  style?: TextStyle;
}>;

export function Text({ children, variant = 'body', style }: Props) {
  const {
    theme: { colors, tokens },
  } = useAppTheme();
  const type = tokens.typography[variant];

  return (
    <RNText
      style={[
        {
          color: colors.text,
          fontSize: type.fontSize,
          fontWeight: type.fontWeight,
        },
        style,
      ]}>
      {children}
    </RNText>
  );
}

