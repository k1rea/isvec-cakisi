import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { Colors } from '@/constants/Colors';

type RoleFilterProps = {
  roles: string[];
  selected: string;
  onSelect: (role: string) => void;
};

// Yana kaydırılan rol butonları
export default function RoleFilter({ roles, selected, onSelect }: RoleFilterProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      style={styles.scroll}
      contentContainerStyle={styles.content}
    >
      {roles.map((role) => {
        const active = role === selected;
        return (
          <Pressable
            key={role}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            onPress={() => onSelect(role)}
            style={[styles.chip, active && styles.activeChip]}
          >
            <Text style={[styles.text, active && styles.activeText]}>{role}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  // Uzun liste butonları sıkıştırmasın
  scroll: { flexGrow: 0, flexShrink: 0, marginBottom: 12 },
  content: { gap: 8, paddingHorizontal: 16 },
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
  },
  activeChip: { backgroundColor: Colors.gold, borderColor: Colors.gold },
  text: { color: Colors.muted, fontSize: 14, fontWeight: '600' },
  activeText: { color: Colors.navy },
});
