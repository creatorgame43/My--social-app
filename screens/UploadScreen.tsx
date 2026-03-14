import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, TextInput, ScrollView } from 'react-native';

export default function UploadScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [uploading, setUploading] = useState(false);

  const handleUpload = async () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a title');
      return;
    }

    setUploading(true);
    // Simulate upload process
    setTimeout(() => {
      Alert.alert('Success', 'Video uploaded successfully!');
      setTitle('');
      setDescription('');
      setUploading(false);
    }, 2000);
  };

  const selectVideo = () => {
    Alert.alert('Select Video', 'Choose video source');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📤 Upload Video</Text>
      </View>

      <View style={styles.content}>
        <TouchableOpacity style={styles.uploadArea} onPress={selectVideo}>
          <Text style={styles.uploadIcon}>🎬</Text>
          <Text style={styles.uploadText}>Tap to select video</Text>
          <Text style={styles.uploadSubtext}>MP4, WebM up to 500MB</Text>
        </TouchableOpacity>

        <View style={styles.form}>
          <View style={styles.formGroup}>
            <Text style={styles.label}>Video Title *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter video title..."
              placeholderTextColor="#666"
              value={title}
              onChangeText={setTitle}
              maxLength={100}
            />
            <Text style={styles.charCount}>{title.length}/100</Text>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Description</Text>
            <TextInput
              style={[styles.input, styles.descriptionInput]}
              placeholder="Tell viewers about your video..."
              placeholderTextColor="#666"
              value={description}
              onChangeText={setDescription}
              maxLength={500}
              multiline
              numberOfLines={4}
            />
            <Text style={styles.charCount}>{description.length}/500</Text>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Tags (separated by #)</Text>
            <TextInput
              style={styles.input}
              placeholder="#Swahili #Tanzania #Video"
              placeholderTextColor="#666"
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Visibility</Text>
            <View style={styles.visibilityOptions}>
              <TouchableOpacity style={styles.visibilityButton}>
                <Text style={styles.visibilityButtonText}>🌍 Public</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.visibilityButton}>
                <Text style={styles.visibilityButtonText}>👥 Friends</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.visibilityButton}>
                <Text style={styles.visibilityButtonText}>🔒 Private</Text>
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity
            style={[styles.uploadButton, uploading && styles.uploadButtonDisabled]}
            onPress={handleUpload}
            disabled={uploading}
          >
            <Text style={styles.uploadButtonText}>
              {uploading ? '⏳ Uploading...' : '✅ Upload Video'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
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
  content: {
    flex: 1,
    padding: 16,
  },
  uploadArea: {
    backgroundColor: '#1a1a1a',
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#FF6B35',
    borderRadius: 12,
    paddingVertical: 40,
    alignItems: 'center',
    marginBottom: 20,
  },
  uploadIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  uploadText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  uploadSubtext: {
    fontSize: 12,
    color: '#888',
    marginTop: 4,
  },
  form: {
    gap: 16,
  },
  formGroup: {
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#1a1a1a',
    color: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#333',
    fontSize: 14,
  },
  descriptionInput: {
    textAlignVertical: 'top',
    minHeight: 100,
  },
  charCount: {
    fontSize: 11,
    color: '#666',
    marginTop: 4,
    textAlign: 'right',
  },
  visibilityOptions: {
    flexDirection: 'row',
    gap: 8,
  },
  visibilityButton: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FF6B35',
  },
  visibilityButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  uploadButton: {
    backgroundColor: '#FF6B35',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  uploadButtonDisabled: {
    backgroundColor: '#999',
  },
  uploadButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
