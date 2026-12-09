
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },

  header: {
    backgroundColor: '#FFFFFF',
    paddingTop: 55,
    paddingBottom: 28,
    paddingHorizontal: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#E8EDF2',
  },

  headerTitle: {
    fontSize: 30,
    fontWeight: '700',
    color: '#243B53',
    letterSpacing: -1,
  },

  subtitle: {
    fontSize: 14,
    color: '#82909F',
    marginTop: 6,
  },

  list: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 30,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#F7F9FC',
  },

  message: {
    marginTop: 14,
    color: '#64748B',
    fontSize: 14,
  },

  error: {
    color: '#DC2626',
    textAlign: 'center',
    marginBottom: 18,
  },

  button: {
    backgroundColor: '#243B53',
    paddingVertical: 13,
    paddingHorizontal: 22,
    borderRadius: 10,
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});

export default styles;
