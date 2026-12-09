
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

  const [profileName, setProfileName] = useState(() => {
    try {
      if (typeof localStorage !== 'undefined') {
        return localStorage.getItem('connecta_profile_name') || 'Letícia';
      }
    } catch (err) {
      console.log('Erro ao recuperar perfil:', err);
    }

    return 'Letícia';
  });

  const [editingProfile, setEditingProfile] = useState(false);
  const [editedName, setEditedName] = useState(profileName);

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

  function saveProfile() {
    const name = editedName.trim();

    if (!name) return;

    setProfileName(name);
    setEditedName(name);
    setEditingProfile(false);

    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('connecta_profile_name', name);
      }
    } catch (err) {
      console.log('Erro ao salvar perfil:', err);
    }
  }

  function cancelProfileEdit() {
    setEditedName(profileName);
    setEditingProfile(false);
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
                  <Text style={headerStyles.emptyIconText}>☆</Text>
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
        <View style={profileStyles.container}>
          <View style={profileStyles.header}>
            <Text style={profileStyles.headerTitle}>
              Meu perfil
            </Text>

            <Text style={profileStyles.headerSubtitle}>
              Gerencie suas informações pessoais.
            </Text>
          </View>

          <View style={profileStyles.content}>
            <View style={profileStyles.profileCard}>
              <View style={profileStyles.avatarContainer}>
                <View style={profileStyles.avatar}>
                  <Text style={profileStyles.avatarText}>
                    {(profileName.trim()[0] || 'L').toUpperCase()}
                  </Text>
                </View>

                <View style={profileStyles.onlineIndicator} />
              </View>

              {editingProfile ? (
                <>
                  <Text style={profileStyles.inputLabel}>
                    Seu nome
                  </Text>

                  <TextInput
                    style={profileStyles.nameInput}
                    value={editedName}
                    onChangeText={setEditedName}
                    placeholder="Digite seu nome"
                    placeholderTextColor="#8493A8"
                    maxLength={40}
                  />

                  <View style={profileStyles.editButtons}>
                    <TouchableOpacity
                      style={profileStyles.cancelButton}
                      onPress={cancelProfileEdit}
                    >
                      <Text style={profileStyles.cancelButtonText}>
                        Cancelar
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={profileStyles.saveButton}
                      onPress={saveProfile}
                      disabled={!editedName.trim()}
                    >
                      <Text style={profileStyles.saveButtonText}>
                        Salvar
                      </Text>
                    </TouchableOpacity>
                  </View>
                </>
              ) : (
                <>
                  <Text style={profileStyles.name}>
                    {profileName}
                  </Text>

                  <View style={profileStyles.memberBadge}>
                    <Text style={profileStyles.memberBadgeText}>
                      MEMBRO CONNECTA
                    </Text>
                  </View>

                  <TouchableOpacity
                    style={profileStyles.editButton}
                    onPress={() => {
                      setEditedName(profileName);
                      setEditingProfile(true);
                    }}
                  >
                    <Text style={profileStyles.editButtonText}>
                      ✎  Editar perfil
                    </Text>
                  </TouchableOpacity>
                </>
              )}
            </View>

            <View style={profileStyles.statsCard}>
              <View style={profileStyles.statsIcon}>
                <Text style={profileStyles.statsIconText}>☆</Text>
              </View>

              <View style={profileStyles.statsInfo}>
                <Text style={profileStyles.statsLabel}>
                  Publicações salvas
                </Text>

                <Text style={profileStyles.statsDescription}>
                  Seus conteúdos favoritos.
                </Text>
              </View>

              <Text style={profileStyles.statsNumber}>
                {savedIds.length}
              </Text>
            </View>

            <View style={profileStyles.infoCard}>
              <Text style={profileStyles.infoTitle}>
                Sobre o Connecta
              </Text>

              <Text style={profileStyles.infoText}>
                Um espaço para explorar, organizar e guardar conteúdos
                importantes em um só lugar.
              </Text>

              <View style={profileStyles.infoFooter}>
                <Text style={profileStyles.infoBrand}>
                  CONNECTA.
                </Text>

                <Text style={profileStyles.version}>
                  Versão 1.0.0
                </Text>
              </View>
            </View>
          </View>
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

const profileStyles = {
  container: {
    flex: 1,
    backgroundColor: '#F1F5FB',
  },

  header: {
    backgroundColor: '#172B4D',
    paddingTop: 38,
    paddingBottom: 65,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 26,
    borderBottomRightRadius: 26,
  },

  headerTitle: {
    fontSize: 27,
    fontWeight: '800',
    color: '#FFFFFF',
  },

  headerSubtitle: {
    fontSize: 13,
    color: '#C5D5EE',
    marginTop: 7,
  },

  content: {
    paddingHorizontal: 20,
    marginTop: -38,
    paddingBottom: 20,
  },

  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 25,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E1E8F2',
    shadowColor: '#172B4D',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.07,
    shadowRadius: 12,
    elevation: 3,
  },

  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 32,
    backgroundColor: '#3978F6',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 5,
    borderColor: '#E5EEFF',
  },

  avatarText: {
    fontSize: 43,
    fontWeight: '800',
    color: '#FFFFFF',
  },

  onlineIndicator: {
    position: 'absolute',
    width: 19,
    height: 19,
    borderRadius: 10,
    backgroundColor: '#22C55E',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    right: 2,
    bottom: 2,
  },

  name: {
    fontSize: 23,
    fontWeight: '800',
    color: '#172B4D',
    marginTop: 2,
  },

  memberBadge: {
    backgroundColor: '#EAF1FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginTop: 10,
  },

  memberBadgeText: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.2,
    color: '#3978F6',
  },

  editButton: {
    backgroundColor: '#3978F6',
    paddingVertical: 12,
    paddingHorizontal: 23,
    borderRadius: 12,
    marginTop: 20,
  },

  editButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },

  inputLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#60728A',
    marginBottom: 8,
  },

  nameInput: {
    width: '100%',
    height: 48,
    backgroundColor: '#F1F5FB',
    borderWidth: 1,
    borderColor: '#DCE5F1',
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 15,
    color: '#172B4D',
    textAlign: 'center',
    outlineStyle: 'none',
  },

  editButtons: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 15,
  },

  cancelButton: {
    paddingVertical: 11,
    paddingHorizontal: 18,
    borderRadius: 11,
    backgroundColor: '#F1F5FB',
  },

  cancelButtonText: {
    color: '#60728A',
    fontSize: 13,
    fontWeight: '700',
  },

  saveButton: {
    paddingVertical: 11,
    paddingHorizontal: 23,
    borderRadius: 11,
    backgroundColor: '#3978F6',
  },

  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },

  statsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    marginTop: 18,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E1E8F2',
  },

  statsIcon: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: '#EAF1FF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  statsIconText: {
    fontSize: 29,
    color: '#3978F6',
  },

  statsInfo: {
    flex: 1,
    marginLeft: 13,
  },

  statsLabel: {
    fontSize: 14,
    fontWeight: '800',
    color: '#172B4D',
  },

  statsDescription: {
    fontSize: 11,
    color: '#8493A8',
    marginTop: 4,
  },

  statsNumber: {
    fontSize: 25,
    fontWeight: '800',
    color: '#3978F6',
  },

  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 20,
    marginTop: 18,
    borderWidth: 1,
    borderColor: '#E1E8F2',
  },

  infoTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#172B4D',
  },

  infoText: {
    fontSize: 12,
    color: '#60728A',
    lineHeight: 20,
    marginTop: 9,
  },

  infoFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#EDF1F7',
    marginTop: 17,
    paddingTop: 13,
  },

  infoBrand: {
    fontSize: 11,
    fontWeight: '800',
    color: '#3978F6',
    letterSpacing: 1,
  },

  version: {
    fontSize: 10,
    color: '#8493A8',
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
};
