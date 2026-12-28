import { Pressable, StyleSheet, Text } from 'react-native';
import { Colors } from '@/constants/Colors';

type ButtonProps = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'danger';
  small?: boolean;
  disabled?: boolean;
};

// Uygulamadaki bütün butonlar bu bileşen
export default function Button({
  title,
  onPress,
  variant = 'primary',
  small = false,
  disabled = false,
}: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        styles[variant],
        small && styles.small,
        disabled && styles.disabled,
        pressed && styles.pressed,
      ]}
    >
      <Text
        style={[
          styles.text,
          variant === 'danger' && styles.dangerText,
          small && styles.smallText,
          disabled && styles.disabledText,
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 14,
    borderWidth: 1,
  },
  primary: { backgroundColor: Colors.gold, borderColor: Colors.gold },
  danger: { backgroundColor: 'transparent', borderColor: Colors.danger },
  small: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: 10 },
  disabled: { backgroundColor: Colors.card, borderColor: Colors.border },
  pressed: { opacity: 0.7 },
  text: { color: Colors.navy, fontSize: 18, fontWeight: 'bold' },
  dangerText: { color: Colors.danger },
  smallText: { fontSize: 14 },
  disabledText: { color: Colors.muted },
});
