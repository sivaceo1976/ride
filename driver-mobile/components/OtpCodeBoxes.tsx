import React, { ComponentRef, useRef, useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { NV_COLORS } from '../src/lib/theme';

interface OtpCodeBoxesProps {
  value: string;
  onChange: (next: string) => void;
  accentColor?: string;
}

export default function OtpCodeBoxes({
  value,
  onChange,
  accentColor = NV_COLORS.tangerine,
}: OtpCodeBoxesProps) {
  const inputRefs = useRef<Array<ComponentRef<typeof TextInput> | null>>([]);
  const [focusedIndex, setFocusedIndex] = useState<number>(0);

  const digits = Array.from({ length: 6 }, (_, i) => value[i] || '');

  const handleChangeText = (index: number, raw: string) => {
    const clean = raw.replace(/\D/g, '');
    if (clean.length > 1) {
      const pasted = clean.slice(0, 6);
      onChange(pasted);
      const nextIdx = Math.min(5, pasted.length - 1);
      inputRefs.current[nextIdx]?.focus();
      return;
    }

    const nextDigits = [...digits];
    nextDigits[index] = clean;
    onChange(nextDigits.join('').slice(0, 6));

    if (clean && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (index: number, key: string) => {
    if (key === 'Backspace' && !digits[index] && index > 0) {
      const nextDigits = [...digits];
      nextDigits[index - 1] = '';
      onChange(nextDigits.join(''));
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <View style={styles.row}>
      {digits.map((digit, idx) => {
        const isFocused = focusedIndex === idx;
        return (
          <TextInput
            key={idx}
            ref={(el) => {
              inputRefs.current[idx] = el;
            }}
            style={[
              styles.box,
              digit ? styles.boxFilled : null,
              isFocused ? { borderColor: accentColor, borderWidth: 2 } : null,
            ]}
            keyboardType="number-pad"
            maxLength={6}
            value={digit}
            placeholder="•"
            placeholderTextColor={NV_COLORS.textDim}
            onFocus={() => setFocusedIndex(idx)}
            onChangeText={(txt) => handleChangeText(idx, txt)}
            onKeyPress={({ nativeEvent }) => handleKeyPress(idx, nativeEvent.key)}
            textAlign="center"
            selectionColor={NV_COLORS.tangerine}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'space-between',
  },
  box: {
    flex: 1,
    height: 54,
    borderRadius: 12,
    backgroundColor: NV_COLORS.surfaceLow,
    borderWidth: 1,
    borderColor: NV_COLORS.outlineVariant,
    color: NV_COLORS.white,
    fontSize: 22,
    fontWeight: '700',
  },
  boxFilled: {
    borderColor: NV_COLORS.tangerine,
  },
});
