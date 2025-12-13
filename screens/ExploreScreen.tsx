import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, TextInput } from 'react-native';

interface TrendingTag {
  id: string;
  tag: string;
  count: number;
}

const trendingTags: TrendingTag[] = [
  { id: '1', tag: '#Swahili', count: 125000 },
  { id: '2', tag: '#Tanzania', count: 98500 },
  { id: '3', tag: '#Kenya', count: 87600 },
  { id: '4', tag: '#Innovation', count: 54200 },
  { id: '5', tag: '#Africa', count: 142000 },
];

export default function ExploreScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🔍 Explore</Text>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search videos, users, tags..."
          placeholderTextColor="#666"
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🔥 Trending Now</Text>
          {trendingTags.map((tag) => (
            <TouchableOpacity key={tag.id} style={styles.trendingItem}>
              <View>
                <Text style={styles.tagName}>{tag.tag}</Text>
                <Text style={styles.tagCount}>{tag.count.toLocaleString()} videos</Text>
              </View>
              <Text style={styles.arrow}>→</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>👥 Featured Creators</Text>
          <View style={styles.creatorsGrid}>
            {[1, 2, 3, 4].map((i) => (
              <TouchableOpacity key={i} style={styles.creatorCard}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>User {i}</Text>
                </View>
                <Text style={styles.creatorName}>Creator {i}</Text>
                <Text style={styles.creatorFollowers}>10.5K followers</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    paddingTop: 20,
    paddingBottom: 10,
    paddingHorizontal: 16,
    backgroundColor: '#1a1a1a',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF6B35',
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#1a1a1a',
  },
  searchInput: {
    backgroundColor: '#2a2a2a',
    color: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    fontSize: 14,
  },
  section: {
    paddingHorizontal: 16,
    marginTop: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
  },
  trendingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomColor: '#2a2a2a',
    borderBottomWidth: 1,
  },
  tagName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF6B35',
  },
  tagCount: {
    fontSize: 12,
    color: '#888',
    marginTop: 4,
  },
  arrow: {
    color: '#FF6B35',
    fontSize: 20,
  },
  creatorsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  creatorCard: {
    width: '48%',
    backgroundColor: '#1a1a1a',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    alignItems: 'center',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FF6B35',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  avatarText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  creatorName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
  },
  creatorFollowers: {
    fontSize: 12,
    color: '#888',
    marginTop: 4,
  },
});
