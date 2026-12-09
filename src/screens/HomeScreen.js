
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
  const [activeTab, setActiveTab] = useState('home');

  const [savedIds, setSavedIds] = useState(() => {
    try {
      if (typeof localStorage !== 'undefined') {
        const stored = localStorage.getItem('connecta_saved_posts');
        return stored ? JSON.parse(stored) : [];
      }
    } catch (err) {
      console.log('Erro ao recuperar favoritos:', err);
    }

    return [];
  });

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

  function toggleSave(postId) {
    setSavedIds((currentIds) => {
      const updatedIds = currentIds.includes(postId)
        ? currentIds.filter((id) => id !== postId)
        : [...currentIds, postId];

      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(
            'connecta_saved_posts',
            JSON.stringify(updatedIds)
          );
        }
      } catch (err) {
        console.log('Erro ao salvar favoritos:', err);
      }

      return updatedIds;
    });
  }

  const normalizeText = (text) =>
    text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  const filteredPosts = posts.filter((post) =>
    normalizeText(post.title + ' ' + post.body).includes(
      normalizeText(search)
    )
  );

  const savedPosts = posts.filter((post) =>
    savedIds.includes(post.id)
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
          <Text style={styles.buttonText}>
            Tentar novamente
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {activeTab === 'home' && (
        <>
          <View style={styles.header}>
            <View style={headerStyles.brandRow}>
              <View style={headerStyles.logo}>
                <Text style={headerStyles.logoText}>C</Text>
              </View>

              <Text style={headerStyles.brandLabel}>
                SEU ESPAÇO DIGITAL
              </Text>
            </View>

            <Text style={styles.headerTitle}>
              Connecta.
            </Text>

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
                <TouchableOpacity
                  onPress={() => setSearch('')}
                >
                  <Text style={headerStyles.clearButton}>
                    ✕
                  </Text>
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
            renderItem={({ item }) => (
              <PostCard
                post={item}
                isSaved={savedIds.includes(item.id)}
                onToggleSave={() => toggleSave(item.id)}
              />
            )}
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
                  <Text style={headerStyles.emptyIconText}>
                    ⌕
                  </Text>
                </View>

                <Text style={headerStyles.emptyTitle}>
                  Nenhum resultado encontrado
                </Text>

                <Text style={headerStyles.emptyText}>
                  Tente buscar por outro termo.
                </Text>

                {search.length > 0 && (
                  <TouchableOpacity
                    onPress={() => setSearch('')}
                  >
                    <Text style={headerStyles.clearSearch}>
                      Limpar pesquisa
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            }
          />
        </>
      )}

      {activeTab === 'saved' && (
        <>
          <View style={headerStyles.savedHeader}>
            <Text style={headerStyles.sectionTitle}>
              Publicações salvas
            </Text>

            <Text style={headerStyles.sectionSubtitle}>
              Seus conteúdos favoritos em um só lugar.
            </Text>

            <View style={headerStyles.resultsRow}>
              <Text style={headerStyles.resultsLabel}>
                Favoritos
              </Text>

              <View style={headerStyles.countBadge}>
                <Text style={headerStyles.countText}>
                  {savedPosts.length}
                </Text>
              </View>
            </View>
          </View>

          <FlatList
            data={savedPosts}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <PostCard
                post={item}
                isSaved={savedIds.includes(item.id)}
                onToggleSave={() => toggleSave(item.id)}
              />
            )}
            contentContainerStyle={[
              styles.list,
              savedPosts.length === 0 && { flexGrow: 1 }
            ]}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <View style={headerStyles.emptyContainer}>
                <View style={headerStyles.emptyIcon}>
                  <Text style={headerStyles.emptyIconText}>
                    ☆
                  </Text>
                </View>

                <Text style={headerStyles.emptyTitle}>
                  Nenhum favorito ainda
                </Text>

                <Text style={headerStyles.emptyText}>
                  Toque na estrela de uma publicação para salvá-la aqui.
                </Text>

                <TouchableOpacity
                  style={headerStyles.exploreButton}
                  onPress={() => setActiveTab('home')}
                >
                  <Text style={headerStyles.exploreButtonText}>
                    Explorar publicações
                  </Text>
                </TouchableOpacity>
              </View>
            }
          />
        </>
      )}

      {activeTab === 'profile' && (
        <View style={navigationStyles.placeholder}>
          <View style={navigationStyles.placeholderIcon}>
            <Text style={navigationStyles.placeholderIconText}>
              ☺
            </Text>
          </View>

          <Text style={navigationStyles.placeholderTitle}>
            Meu perfil
          </Text>

          <Text style={navigationStyles.placeholderText}>
            Em breve você poderá personalizar seu perfil.
          </Text>
        </View>
      )}

      <View style={navigationStyles.bottomBar}>
        <TouchableOpacity
          style={navigationStyles.navItem}
          onPress={() => setActiveTab('home')}
        >
          <Text
            style={[
              navigationStyles.navIcon,
              activeTab === 'home' && navigationStyles.activeIcon
            ]}
          >
            ⌂
          </Text>

          <Text
            style={[
              navigationStyles.navLabel,
              activeTab === 'home' && navigationStyles.activeLabel
            ]}
          >
            Início
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={navigationStyles.navItem}
          onPress={() => setActiveTab('saved')}
        >
          <Text
            style={[
              navigationStyles.navIcon,
              activeTab === 'saved' && navigationStyles.activeIcon
            ]}
          >
            ☆
          </Text>

          <Text
            style={[
              navigationStyles.navLabel,
              activeTab === 'saved' && navigationStyles.activeLabel
            ]}
          >
            Salvos
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={navigationStyles.navItem}
          onPress={() => setActiveTab('profile')}
        >
          <Text
            style={[
              navigationStyles.navIcon,
              activeTab === 'profile' && navigationStyles.activeIcon
            ]}
          >
            ☺
          </Text>

          <Text
            style={[
              navigationStyles.navLabel,
              activeTab === 'profile' && navigationStyles.activeLabel
            ]}
          >
            Perfil
          </Text>
        </TouchableOpacity>
      </View>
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

  savedHeader: {
    paddingHorizontal: 20,
    paddingTop: 35,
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
    textAlign: 'center',
    lineHeight: 21,
  },

  clearSearch: {
    color: '#635BDB',
    fontWeight: '700',
    fontSize: 13,
    marginTop: 18,
  },

  exploreButton: {
    backgroundColor: '#3978F6',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 12,
    marginTop: 20,
  },

  exploreButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
};

const navigationStyles = {
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E1E8F2',
    paddingTop: 10,
    paddingBottom: 12,
    paddingHorizontal: 12,
  },

  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 5,
  },

  navIcon: {
    fontSize: 25,
    color: '#8493A8',
  },

  activeIcon: {
    color: '#3978F6',
  },

  navLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#8493A8',
    marginTop: 4,
  },

  activeLabel: {
    color: '#3978F6',
    fontWeight: '800',
  },

  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
  },

  placeholderIcon: {
    width: 76,
    height: 76,
    borderRadius: 24,
    backgroundColor: '#DCE9FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },

  placeholderIconText: {
    fontSize: 38,
    color: '#3978F6',
  },

  placeholderTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#172B4D',
  },

  placeholderText: {
    fontSize: 14,
    color: '#8493A8',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 22,
  },
};
