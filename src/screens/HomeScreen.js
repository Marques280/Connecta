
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
        <ActivityIndicator size="large" color="#3978F6" />
        <Text style={styles.message}>
          Preparando seu Connecta...
        </Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => loadPosts()}
        >
          <Text style={styles.buttonText}>Tentar novamente</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={headerStyles.brandRow}>
          <View style={headerStyles.logo}>
            <Text style={headerStyles.logoText}>C</Text>
          </View>

          <Text style={headerStyles.brandLabel}>
            SEU ESPAÇO DIGITAL
          </Text>
        </View>

        <Text style={styles.headerTitle}>Connecta.</Text>

        <Text style={styles.subtitle}>
          Suas informações em um só lugar.
        </Text>

        <View style={headerStyles.headerDecoration} />
      </View>

      <View style={headerStyles.content}>
        <Text style={headerStyles.sectionTitle}>
          Explorar publicações
        </Text>

        <Text style={headerStyles.sectionSubtitle}>
          Encontre os conteúdos que você procura.
        </Text>

        <View style={headerStyles.searchContainer}>
          <Text style={headerStyles.searchIcon}>⌕</Text>

          <TextInput
            style={headerStyles.searchInput}
            placeholder="Buscar publicações..."
            placeholderTextColor="#8493A8"
            value={search}
            onChangeText={setSearch}
          />

          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Text style={headerStyles.clearButton}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={headerStyles.resultsRow}>
          <Text style={headerStyles.resultsLabel}>
            Resultados encontrados
          </Text>

          <View style={headerStyles.countBadge}>
            <Text style={headerStyles.countText}>
              {filteredPosts.length}
            </Text>
          </View>
        </View>
      </View>

      <FlatList
        data={filteredPosts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <PostCard post={item} />}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => loadPosts(true)}
            tintColor="#3978F6"
            colors={['#3978F6', '#635BDB']}
          />
        }
        ListEmptyComponent={
          <View style={headerStyles.emptyContainer}>
            <View style={headerStyles.emptyIcon}>
              <Text style={headerStyles.emptyIconText}>⌕</Text>
            </View>

            <Text style={headerStyles.emptyTitle}>
              Nenhum resultado encontrado
            </Text>

            <Text style={headerStyles.emptyText}>
              Tente buscar por outro termo.
            </Text>

            {search.length > 0 && (
              <TouchableOpacity onPress={() => setSearch('')}>
                <Text style={headerStyles.clearSearch}>
                  Limpar pesquisa
                </Text>
              </TouchableOpacity>
            )}
          </View>
        }
      />
    </View>
  );
}

const headerStyles = {
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },

  logo: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: '#3978F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  logoText: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '800',
  },

  brandLabel: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.8,
    color: '#C5D5EE',
  },

  headerDecoration: {
    position: 'absolute',
    width: 75,
    height: 5,
    borderRadius: 5,
    backgroundColor: '#3978F6',
    bottom: 12,
    right: 24,
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 25,
    paddingBottom: 5,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#172B4D',
  },

  sectionSubtitle: {
    fontSize: 13,
    color: '#8493A8',
    marginTop: 5,
    marginBottom: 18,
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DCE5F1',
    borderRadius: 14,
    paddingHorizontal: 15,
    height: 54,
    shadowColor: '#172B4D',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },

  searchIcon: {
    fontSize: 25,
    color: '#3978F6',
    marginRight: 10,
  },

  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#172B4D',
    outlineStyle: 'none',
  },

  clearButton: {
    color: '#8493A8',
    fontSize: 17,
    padding: 5,
  },

  resultsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 8,
  },

  resultsLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#60728A',
    marginRight: 9,
  },

  countBadge: {
    backgroundColor: '#DCE9FF',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 8,
  },

  countText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#3978F6',
  },

  emptyContainer: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 45,
  },

  emptyIcon: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: '#DCE9FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },

  emptyIconText: {
    fontSize: 38,
    color: '#3978F6',
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#172B4D',
    textAlign: 'center',
  },

  emptyText: {
    fontSize: 13,
    color: '#8493A8',
    marginTop: 7,
  },

  clearSearch: {
    color: '#635BDB',
    fontWeight: '700',
    fontSize: 13,
    marginTop: 18,
  },
};
