import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Entypo from '@expo/vector-icons/Entypo';

const POSTS = [
  {
    id: '1',
    initials: 'CP',
    initialsColor: '#444',
    name: 'Chef Pinoy',
    time: '2 hrs ago',
    content: 'Sharing my top-secret Healthy Bowl recipe today! Best for breakfast or post-workout meals. 🍲🥒',
    link: { title: 'Special Healthy Recipe', subtitle: 'Click to view details and ingredients' },
    likes: 124,
    comments: 42,
  },
  {
    id: '2',
    initials: 'MS',
    initialsColor: '#444',
    name: 'Maria Santos',
    time: '5 hrs ago',
    content: 'Just finished my 5K morning run around the campus! Feels so refreshing. Keep moving guys! 🏃‍♀️💧',
    likes: 89,
    comments: 12,
  },
  {
    id: '3',
    initials: 'FG',
    initialsColor: '#444',
    name: 'Fitness Guide',
    time: 'Yesterday',
    content: 'Quick reminder: Drinking water before meals helps boost metabolism by 24% over a period of 1–1.5 hours. Stay hydrated! 💪💧',
    likes: 256,
    comments: 38,
  },
];

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.postInputCard}>
        <View style={styles.postInputRow}>
          <View style={styles.avatarBlue}>
            <FontAwesome name="user" size={20} color="#fff" />
          </View>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.textInput}
              placeholder="What's on your mind, Jason?"
              placeholderTextColor="#999"
              editable={false}
            />
          </View>
        </View>
        <View style={styles.postActions}>
          <View style={styles.postAction}>
            <Entypo name="video-camera" size={16} color="#E53935" />
            <Text style={styles.postActionText}>Live</Text>
          </View>
          <View style={styles.postAction}>
            <FontAwesome name="photo" size={16} color="#43A047" />
            <Text style={styles.postActionText}>Photo</Text>
          </View>
          <View style={styles.postAction}>
            <FontAwesome name="smile-o" size={16} color="#FFC107" />
            <Text style={styles.postActionText}>Feeling</Text>
          </View>
        </View>
      </View>

      {POSTS.map((post) => (
        <View key={post.id} style={styles.postCard}>
          <View style={styles.postHeader}>
            <View style={[styles.avatar, { backgroundColor: post.initialsColor }]}>
              <Text style={styles.avatarText}>{post.initials}</Text>
            </View>
            <View style={styles.postMeta}>
              <Text style={styles.postName}>{post.name}</Text>
              <Text style={styles.postTime}>{post.time}</Text>
            </View>
            <Entypo name="dots-three-horizontal" size={18} color="#999" />
          </View>

          <Text style={styles.postContent}>{post.content}</Text>

          {post.link && (
            <TouchableOpacity style={styles.linkPreview} onPress={() => router.push('/(drawer)/(tabs)/details')}>
              <MaterialIcons name="restaurant-menu" size={20} color="#2196F3" style={{ marginRight: 10 }} />
              <View style={{ flex: 1 }}>
                <Text style={styles.linkTitle}>{post.link.title}</Text>
                <Text style={styles.linkSubtitle}>{post.link.subtitle}</Text>
              </View>
              <FontAwesome name="chevron-right" size={14} color="#999" />
            </TouchableOpacity>
          )}

          <View style={styles.statsRow}>
            <View style={styles.statsLeft}>
              <FontAwesome name="thumbs-up" size={14} color="#2196F3" />
              <Text style={styles.statsText}>{post.likes} Likes</Text>
            </View>
            <Text style={styles.statsText}>{post.comments} Comments</Text>
          </View>

          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.actionButton}>
              <FontAwesome name="thumbs-o-up" size={16} color="#666" />
              <Text style={styles.actionText}>Like</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <FontAwesome name="comment-o" size={16} color="#666" />
              <Text style={styles.actionText}>Comment</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <FontAwesome name="share-alt" size={16} color="#666" />
              <Text style={styles.actionText}>Share</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}

      <View style={{ height: 20 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8EDF2',
  },
  postInputCard: {
    backgroundColor: '#fff',
    marginHorizontal: 10,
    marginTop: 10,
    borderRadius: 10,
    padding: 12,
  },
  postInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatarBlue: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#90CAF9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputWrapper: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#CCA700',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 3,
  },
  textInput: {
    fontSize: 14,
    color: '#333',
  },
  postActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  postAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  postActionText: {
    fontSize: 13,
    color: '#333',
    fontWeight: '500',
  },
  postCard: {
    backgroundColor: '#fff',
    marginHorizontal: 10,
    marginTop: 10,
    borderRadius: 10,
    padding: 12,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  postMeta: {
    flex: 1,
    marginLeft: 10,
  },
  postName: {
    fontWeight: 'bold',
    fontSize: 15,
    color: '#222',
  },
  postTime: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  postContent: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
    marginTop: 10,
  },
  linkPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    padding: 12,
    marginTop: 10,
    borderLeftWidth: 3,
    borderLeftColor: '#4CAF50',
  },
  linkTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2196F3',
  },
  linkSubtitle: {
    fontSize: 12,
    color: '#777',
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  statsLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  statsText: {
    fontSize: 13,
    color: '#666',
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 8,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  actionText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
});
