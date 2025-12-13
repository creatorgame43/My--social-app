import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, FlatList } from 'react-native';

interface Message {
  id: string;
  userName: string;
  userAvatar: string;
  lastMessage: string;
  timestamp: string;
  unread: boolean;
}

const mockMessages: Message[] = [
  {
    id: '1',
    userName: 'User1',
    userAvatar: '👤',
    lastMessage: 'That was awesome! 🔥',
    timestamp: '5m ago',
    unread: true,
  },
  {
    id: '2',
    userName: 'User2',
    userAvatar: '👤',
    lastMessage: 'Thanks for following back!',
    timestamp: '1h ago',
    unread: false,
  },
  {
    id: '3',
    userName: 'User3',
    userAvatar: '👤',
    lastMessage: 'Can we collaborate? 🎬',
    timestamp: '2h ago',
    unread: false,
  },
];

export default function InboxScreen() {
  const [messages, setMessages] = useState(mockMessages);
  const [selectedChat, setSelectedChat] = useState<string | null>(null);

  const renderMessageItem = ({ item }: { item: Message }) => (
    <TouchableOpacity
      style={[styles.messageItem, item.unread && styles.unreadMessage]}
      onPress={() => setSelectedChat(item.id)}
    >
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{item.userAvatar}</Text>
      </View>
      <View style={styles.messageContent}>
        <View style={styles.messageHeader}>
          <Text style={styles.userName}>{item.userName}</Text>
          <Text style={styles.timestamp}>{item.timestamp}</Text>
        </View>
        <Text style={styles.messageText} numberOfLines={1}>
          {item.lastMessage}
        </Text>
      </View>
      {item.unread && <View style={styles.unreadDot} />}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📬 Inbox</Text>
        <TouchableOpacity>
          <Text style={styles.headerButton}>➕</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={messages}
        renderItem={renderMessageItem}
        keyExtractor={(item) => item.id}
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
  headerButton: {
    fontSize: 24,
  },
  messageItem: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomColor: '#1a1a1a',
    borderBottomWidth: 1,
    alignItems: 'center',
  },
  unreadMessage: {
    backgroundColor: '#1a1a1a',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FF6B35',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 24,
  },
  messageContent: {
    flex: 1,
  },
  messageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  userName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
  },
  timestamp: {
    fontSize: 12,
    color: '#888',
  },
  messageText: {
    fontSize: 13,
    color: '#aaa',
  },
  unreadDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FF6B35',
    marginLeft: 8,
  },
});
