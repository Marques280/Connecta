
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity
} from 'react-native';

export default function PostCard({ post, isSaved, onToggleSave }) {
  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {String(post.userId).slice(0, 1)}
          </Text>
        </View>

        <View style={styles.userInfo}>
          <Text style={styles.userName}>
            Usuário {post.userId}
          </Text>
          <Text style={styles.date}>
            Publicação #{post.id}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={onToggleSave}
          activeOpacity={0.7}
        >
          <Text style={[
            styles.favoriteIcon,
            isSaved && styles.favoriteActive
          ]}>
            {isSaved ? '★' : '☆'}
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.title}>
        {post.title}
      </Text>

      <Text style={styles.body}>
        {post.body}
      </Text>

      <View style={styles.footer}>
        <View style={styles.categoryBadge}>
          <Text style={styles.category}>
            PUBLICAÇÃO
          </Text>
        </View>

        <Text style={styles.readMore}>
          Connecta
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E1E8F2',
    borderLeftWidth: 4,
    borderLeftColor: '#3978F6',
    shadowColor: '#172B4D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },

  top: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },

  avatar: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#E5EEFF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    color: '#3978F6',
    fontSize: 17,
    fontWeight: '800',
  },

  userInfo: {
    flex: 1,
    marginLeft: 12,
  },

  userName: {
    color: '#172B4D',
    fontSize: 14,
    fontWeight: '700',
  },

  date: {
    color: '#8493A8',
    fontSize: 12,
    marginTop: 3,
  },

  favoriteButton: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#F1F5FB',
    justifyContent: 'center',
    alignItems: 'center',
  },

  favoriteIcon: {
    fontSize: 26,
    color: '#8493A8',
  },

  favoriteActive: {
    color: '#F5A623',
  },

  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#172B4D',
    lineHeight: 26,
    marginBottom: 10,
    textTransform: 'capitalize',
  },

  body: {
    fontSize: 14,
    color: '#60728A',
    lineHeight: 23,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#EDF1F7',
  },

  categoryBadge: {
    backgroundColor: '#EAF1FF',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
  },

  category: {
    fontSize: 10,
    fontWeight: '800',
    color: '#3978F6',
    letterSpacing: 1,
  },

  readMore: {
    fontSize: 12,
    color: '#635BDB',
    fontWeight: '700',
  },
});
