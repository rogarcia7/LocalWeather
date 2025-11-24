import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  overlay: { 
    flex: 1, 
    backgroundColor: 'rgba(0,0,0,0.5)', 
    justifyContent: 'flex-end' 
  },
  container: { 
    backgroundColor: '#fff', 
    height: '80%', 
    borderTopLeftRadius: 20, 
    borderTopRightRadius: 20, 
    padding: 20 
  },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 20 
  },
  title: { 
    fontSize: 20, 
    fontWeight: 'bold', 
    color: '#334155' 
  },
  closeBtn: { 
    fontSize: 24, 
    color: '#94a3b8', 
    padding: 5 
  },
  inputRow: { 
    flexDirection: 'row', 
    gap: 10, 
    marginBottom: 10 
  },
  input: { 
    flex: 1, 
    backgroundColor: '#f1f5f9', 
    padding: 12, 
    borderRadius: 10, 
    fontSize: 16 
  },
  searchBtn: { 
    backgroundColor: '#3b82f6', 
    justifyContent: 'center', 
    paddingHorizontal: 15, 
    borderRadius: 10 
  },
  searchBtnText: { 
    fontSize: 20 
  },
  item: { 
    paddingVertical: 15, 
    borderBottomWidth: 1, 
    borderBottomColor: '#f1f5f9' 
  },
  cityName: { 
    fontSize: 16, 
    fontWeight: '600', 
    color: '#0f172a' 
  },
  country: { 
    fontSize: 14, 
    color: '#64748b' 
  }
});