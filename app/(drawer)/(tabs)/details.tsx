import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

const INGREDIENTS = [
  '1 cup Fresh Avocado (sliced)',
  '1/2 cup Quinoa or Brown Rice (cooked)',
  '1/2 cup Cherry Tomatoes (halved)',
  '100g Grilled Chicken Breast or Tofu',
  '1 tbsp Olive Oil & Lemon juice dressing',
  'A pinch of Salt and Black Pepper',
];

const STEPS = [
  'Prepare the base by placing the cooked quinoa or brown rice into a clean, presentation bowl.',
  'Arrange the sliced fresh avocado, halved cherry tomatoes, and grilled chicken breast evenly on top of the base.',
  'Drizzle the mixture with olive oil and fresh lemon juice dressing for a refreshing zest.',
  'Season with a pinch of salt and cracked black pepper according to your taste preferences.',
  'Serve immediately and enjoy your ultimate nutrient-dense post-workout meal!',
];

export default function DetailsScreen() {
  const router = useRouter();
  const [checked, setChecked] = useState<boolean[]>(new Array(INGREDIENTS.length).fill(false));

  const toggleItem = (index: number) => {
    const updated = [...checked];
    updated[index] = !updated[index];
    setChecked(updated);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <FontAwesome name="chevron-left" size={14} color="#fff" />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Special Recipe</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.badgeRow}>
          <View style={styles.badge}>
            <MaterialIcons name="access-time" size={24} color="#2196F3" />
            <Text style={styles.badgeValue}>15 Mins</Text>
            <Text style={styles.badgeLabel}>PREP TIME</Text>
          </View>
          <View style={styles.badge}>
            <MaterialIcons name="local-fire-department" size={24} color="#E53935" />
            <Text style={styles.badgeValue}>350 kcal</Text>
            <Text style={styles.badgeLabel}>CALORIES</Text>
          </View>
          <View style={styles.badge}>
            <MaterialIcons name="favorite" size={24} color="#4CAF50" />
            <Text style={styles.badgeValue}>High</Text>
            <Text style={styles.badgeLabel}>PROTEIN</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Ingredients Checklist</Text>
          <Text style={styles.sectionSubtitle}>Tap ingredients to check off what you have:</Text>
          {INGREDIENTS.map((item, index) => (
            <TouchableOpacity key={index} style={styles.ingredientItem} onPress={() => toggleItem(index)}>
              <MaterialIcons
                name={checked[index] ? 'check-box' : 'check-box-outline-blank'}
                size={24}
                color={checked[index] ? '#4CAF50' : '#999'}
              />
              <Text style={[styles.ingredientText, checked[index] && styles.ingredientChecked]}>
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Preparation Steps</Text>
          {STEPS.map((step, index) => (
            <View key={index} style={styles.stepItem}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{index + 1}</Text>
              </View>
              <Text style={styles.stepText}>{step}</Text>
            </View>
          ))}
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8EDF2',
  },
  header: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 15,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  backText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '500',
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 5,
  },
  content: {
    flex: 1,
  },
  badgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 15,
    marginTop: 15,
    gap: 10,
  },
  badge: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: 'center',
  },
  badgeValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
    marginTop: 6,
  },
  badgeLabel: {
    fontSize: 10,
    color: '#999',
    fontWeight: '600',
    marginTop: 2,
    letterSpacing: 0.5,
  },
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginTop: 15,
    borderRadius: 10,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222',
  },
  sectionSubtitle: {
    fontSize: 13,
    color: '#888',
    marginTop: 4,
    marginBottom: 15,
  },
  ingredientItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  ingredientText: {
    fontSize: 15,
    color: '#333',
    flex: 1,
  },
  ingredientChecked: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 18,
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },
  stepNumberText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  stepText: {
    fontSize: 14,
    color: '#444',
    flex: 1,
    lineHeight: 20,
  },
});
