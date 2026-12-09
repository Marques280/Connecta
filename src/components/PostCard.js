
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
        <Text style={styles.category}>
          PUBLICAÇÃO
        </Text>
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
    borderRadius: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E8EDF2',
  },

  top: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },

  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#E8F0F5',
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    color: '#243B53',
    fontSize: 17,
    fontWeight: '700',
  },

  userInfo: {
    flex: 1,
    marginLeft: 12,
  },

  userName: {
    color: '#243B53',
    fontSize: 14,
    fontWeight: '700',
  },

  date: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 3,
  },

  menu: {
    color: '#94A3B8',
    fontSize: 20,
    letterSpacing: 2,
  },

  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#243B53',
    lineHeight: 26,
    marginBottom: 10,
    textTransform: 'capitalize',
  },

  body: {
    fontSize: 14,
    color: '#64748B',
    lineHeight: 23,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },

  category: {
    fontSize: 10,
    fontWeight: '700',
    color: '#80B7A5',
    letterSpacing: 1,
  },

  readMore: {
    fontSize: 12,
    color: '#82909F',
    fontWeight: '600',
  },
});
