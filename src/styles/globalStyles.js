
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5FB',
  },

  header: {
    backgroundColor: '#172B4D',
    paddingTop: 55,
    paddingBottom: 32,
    paddingHorizontal: 24,
    borderBottomWidth: 4,
    borderBottomColor: '#3978F6',
  },

  headerTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -1,
  },

  subtitle: {
    fontSize: 14,
    color: '#C5D5EE',
    marginTop: 7,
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
    backgroundColor: '#F1F5FB',
  },

  message: {
    marginTop: 14,
    color: '#526783',
    fontSize: 14,
  },

  error: {
    color: '#DC2626',
    textAlign: 'center',
    marginBottom: 18,
  },

  button: {
    backgroundColor: '#3978F6',
    paddingVertical: 13,
    paddingHorizontal: 22,
    borderRadius: 12,
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});

export default styles;
