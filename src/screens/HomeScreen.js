
import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  RefreshControl,
  TextInput
} from 'react-native';

import PostCard from '../components/PostCard';
import { getPosts } from '../services/api';
import styles from '../styles/globalStyles';

export default function HomeScreen() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  async function loadPosts(isRefresh = false) {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    setError('');

    try {
      const data = await getPosts();
      setPosts(data);
    } catch (err) {
      setError('Não foi possível carregar as publicações.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    loadPosts();
  }, []);

  const normalizeText = (text) =>
    text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  const filteredPosts = posts.filter((post) =>
    normalizeText(post.title + ' ' + post.body).includes(
      normalizeText(search)
    )
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={styles.message}>Carregando publicações...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
        <TouchableOpacity style={styles.button} onPress={() => loadPosts()}>
          <Text style={styles.buttonText}>Tentar novamente</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Connecta</Text>
        <Text style={styles.subtitle}>
          Suas informações em um só lugar
        </Text>
      </View>

      <View style={{ paddingHorizontal: 16, paddingTop: 18 }}>
        <TextInput
          style={{
            backgroundColor: '#FFFFFF',
            padding: 15,
            borderRadius: 10,
            borderWidth: 1,
            borderColor: '#E2E8F0',
            fontSize: 15,
          }}
          placeholder="Buscar publicações..."
          placeholderTextColor="#94A3B8"
          value={search}
          onChangeText={setSearch}
        />

        <Text style={{
          color: '#64748B',
          fontSize: 13,
          marginTop: 12,
          marginBottom: 4,
        }}>
          {filteredPosts.length} publicações encontradas
        </Text>
      </View>

      <FlatList
        data={filteredPosts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <PostCard post={item} />}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => loadPosts(true)}
          />
        }
        ListEmptyComponent={
          <Text style={{
            textAlign: 'center',
            color: '#64748B',
            marginTop: 30,
          }}>
            Nenhuma publicação encontrada.
          </Text>
        }
      />
    </View>
  );
}
