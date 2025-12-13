import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Video } from 'expo-av';

interface VideoItem {
  id: string;
  title: string;
  author: string;
  views: number;
  likes: number;
  comments: number;
  uri: string;
}

const mockVideos: VideoItem[] = [
  {
    id: '1',
    title: 'Habari za Asubuhi',
    author: 'User1',
    views: 1250,
    likes: 342,
    comments: 45,
    uri: '',
  },
  {
    id: '2',
    title: 'Furaha ya Kila Siku',
    author: 'User2',
    views: 2150,
    likes: 652,
    comments: 89,
    uri: '',
  },
  {
    id: '3',
    title: 'Tips za Maisha',
    author: 'User3',
    views: 5340,
    likes: 1245,
    comments: 342,
    uri: '',
  },
];

export default function HomeScreen() {
  const [viewingIndex, setViewingIndex] = useState(0);
  const [coins, setCoins] = useState(100);

  const likeVideo = () => {
    setCoins(coins + 1);
  };

  const shareVideo = () => {
    setCoins(coins + 2);
  };

  const renderVideo = ({ item }: { item: VideoItem }) => (
    <View style={styles.videoContainer}>
      <View style={styles.videoPlaceholder}>
        <Text style={styles.placeholderText}>🎬 Video: {item.title}</Text>
      </View>

      <View style={styles.videoInfo}>
        <Text style={styles.authorName}>{item.author}</Text>
        <Text style={styles.videoTitle}>{item.title}</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.stat}>
          <Text style={styles.statNumber}>{item.views}</Text>
          <Text style={styles.statLabel}>Views</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statNumber}>{item.likes}</Text>
          <Text style={styles.statLabel}>Likes</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statNumber}>{item.comments}</Text>
          <Text style={styles.statLabel}>Comments</Text>
        </View>
      </View>

      <View style={styles.actionButtons}>
        <TouchableOpacity style={styles.button} onPress={likeVideo}>
          <Text style={styles.buttonText}>❤️ Like</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={shareVideo}>
          <Text style={styles.buttonText}>📤 Share</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>💬 Comment</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🌐 Swahili Loop</Text>
        <View style={styles.coinsDisplay}>
          <Text style={styles.coinsText}>🪙 {coins} Coins</Text>
        </View>
      </View>

      <FlatList
        data={mockVideos}
        renderItem={renderVideo}
        keyExtractor={(item) => item.id}
        snapToInterval={Dimensions.get('window').height - 100}
        decelerationRate="fast"
        pagingEnabled
        onMomentumScrollEnd={(event) => {
          const contentOffsetY = event.nativeEvent.contentOffset.y;
          const index = Math.round(contentOffsetY / (Dimensions.get('window').height - 100));
          setViewingIndex(index);
        }}
      />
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF6B35',
  },
  coinsDisplay: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  coinsText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  videoContainer: {
    height: Dimensions.get('window').height - 80,
    paddingBottom: 20,
  },
  videoPlaceholder: {
    height: '50%',
    backgroundColor: '#222',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    margin: 16,
  },
  placeholderText: {
    fontSize: 18,
    color: '#666',
  },
  videoInfo: {
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  authorName: {
    fontSize: 14,
    color: '#FF6B35',
    fontWeight: 'bold',
  },
  videoTitle: {
    fontSize: 16,
    color: '#fff',
    marginTop: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  stat: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF6B35',
  },
  statLabel: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  actionButtons: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 10,
  },
  button: {
    flex: 1,
    backgroundColor: '#FF6B35',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
});
