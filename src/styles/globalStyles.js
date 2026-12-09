
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FF',
  },

  header: {
    backgroundColor: '#FFFFFF',
    paddingTop: 55,
    paddingBottom: 28,
    paddingHorizontal: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#E9E8FF',
  },

  headerTitle: {
    fontSize: 30,
    fontWeight: '800',
    color: '#635BDB',
    letterSpacing: -1,
  },

  subtitle: {
    fontSize: 14,
    color: '#77799A',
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
    backgroundColor: '#F5F6FF',
  },

  message: {
    marginTop: 14,
    color: '#77799A',
    fontSize: 14,
  },

  error: {
    color: '#DC2626',
    textAlign: 'center',
    marginBottom: 18,
  },

  button: {
    backgroundColor: '#635BDB',
    paddingVertical: 13,
    paddingHorizontal: 22,
    borderRadius: 12,
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});

export default styles;
