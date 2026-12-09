
import React from 'react';

import {
  View,
  Text,
  StyleSheet
} from 'react-native';

export default function PostCard({ post }) {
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

        <Text style={styles.menu}>•••</Text>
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
    borderColor: '#E5E4FA',
    shadowColor: '#635BDB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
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
    borderRadius: 15,
    backgroundColor: '#E9E8FF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    color: '#635BDB',
    fontSize: 17,
    fontWeight: '800',
  },

  userInfo: {
    flex: 1,
    marginLeft: 12,
  },

  userName: {
    color: '#30345B',
    fontSize: 14,
    fontWeight: '700',
  },

  date: {
    color: '#9293B0',
    fontSize: 12,
    marginTop: 3,
  },

  menu: {
    color: '#9293B0',
    fontSize: 20,
    letterSpacing: 2,
  },

  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#30345B',
    lineHeight: 26,
    marginBottom: 10,
    textTransform: 'capitalize',
  },

  body: {
    fontSize: 14,
    color: '#77799A',
    lineHeight: 23,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#F0EFFB',
  },

  categoryBadge: {
    backgroundColor: '#EEF0FF',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
  },

  category: {
    fontSize: 10,
    fontWeight: '800',
    color: '#635BDB',
    letterSpacing: 1,
  },

  readMore: {
    fontSize: 12,
    color: '#3978F6',
    fontWeight: '700',
  },
});
