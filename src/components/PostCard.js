
import React from 'react';

import {
  View,
  Text,
  StyleSheet
} from 'react-native';

export default function PostCard({ post }) {
  return (
    <View style={styles.card}>

      <Text style={styles.id}>
        PUBLICAÇÃO #{post.id}
      </Text>

      <Text style={styles.title}>
        {post.title}
      </Text>

      <Text style={styles.body}>
        {post.body}
      </Text>

      <Text style={styles.user}>
        Usuário: {post.userId}
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({

  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 3,
  },

  id: {
    color: '#2563EB',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 10,
    textTransform: 'capitalize',
  },

  body: {
    fontSize: 14,
    color: '#64748B',
    lineHeight: 22,
  },

  user: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 12,
  },

});
