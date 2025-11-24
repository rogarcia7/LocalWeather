import { StyleSheet, Platform, StatusBar } from 'react-native';

export const styles = StyleSheet.create({

  container: { 
    flex: 1, 
    backgroundColor: '#e0f2fe', 
    alignItems: 'center', 
    justifyContent: 'center',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 
  },
  containerNight: { 
    backgroundColor: '#0f172a' 
  },
  

  topBar: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 60 : 50,
    right: 20,
    zIndex: 10,
  },
  searchButton: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  searchText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },


  content: { 
    alignItems: 'center', 
    gap: 8, 
    marginTop: 60 
  },
  

  loadingText: { marginTop: 10, fontSize: 16, color: '#3b82f6' },
  errorText: { fontSize: 18, color: '#ef4444', marginBottom: 20, textAlign: 'center', paddingHorizontal: 20 },
  errorIcon: { fontSize: 50, marginBottom: 10 },
  button: { backgroundColor: '#3b82f6', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 8 },
  buttonText: { color: 'white', fontWeight: 'bold' },
  

  cityText: { fontSize: 26, fontWeight: '600', marginBottom: 5 },
  weatherIcon: { fontSize: 90, marginBottom: 0 },
  tempText: { fontSize: 100, fontWeight: 'bold', lineHeight: 110 },
  descText: { fontSize: 20, textTransform: 'uppercase', letterSpacing: 2, marginBottom: 30 },
  

  statsContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.5)',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 20,
    marginBottom: 20,
  },
  statsContainerNight: {
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  statItem: { alignItems: 'center' },
  statLabel: { fontSize: 12, fontWeight: '700', marginBottom: 4, textTransform: 'uppercase' },
  statValue: { fontSize: 20, fontWeight: 'bold' },


  refreshButton: { backgroundColor: 'rgba(0,0,0,0.05)', paddingHorizontal: 20, paddingVertical: 12, borderRadius: 30 },
  refreshButtonNight: { backgroundColor: 'rgba(255,255,255,0.1)' },
  refreshText: { fontWeight: '600' },


  textLight: { color: '#f1f5f9' },    
  textDark: { color: '#0f172a' },     
  textDimLight: { color: '#94a3b8' }, 
  textDimDark: { color: '#64748b' }   
});