import React, { useState, useEffect } from 'react';
import { SafeAreaView, View, Text, Button, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import ChildHome from './src/ChildHome';
import ParentHome from './src/ParentHome';

const API_URL = 'http://localhost:4000'; // Use 10.0.2.2 on Android emulator if needed

export default function App() {
  const [role, setRole] = useState('child');
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // no-op for now
  }, []);

  const fetchProfiles = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/profiles`);
      const json = await res.json();
      setProfiles(json);
    } catch (e) {
      console.warn('Failed to fetch profiles', e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Family Phone — Demo</Text>
        <View style={styles.roleRow}>
          <TouchableOpacity style={[styles.roleBtn, role === 'child' && styles.roleBtnActive]} onPress={() => setRole('child')}>
            <Text style={styles.roleText}>Child</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.roleBtn, role === 'parent' && styles.roleBtnActive]} onPress={() => setRole('parent')}>
            <Text style={styles.roleText}>Parent</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.controls}>
          <Button title="Fetch profiles (API)" onPress={fetchProfiles} />
          {loading && <ActivityIndicator style={{ marginLeft: 8 }} />}
        </View>

        {role === 'child' ? (
          <ChildHome profiles={profiles} />
        ) : (
          <ParentHome profiles={profiles} />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { padding: 16, borderBottomWidth: 1, borderColor: '#eee' },
  title: { fontSize: 18, fontWeight: '600' },
  roleRow: { flexDirection: 'row', marginTop: 8 },
  roleBtn: { padding: 8, marginRight: 8, borderRadius: 6, backgroundColor: '#f2f2f2' },
  roleBtnActive: { backgroundColor: '#cfe9ff' },
  roleText: { fontSize: 14 },
  content: { flex: 1, padding: 16 },
  controls: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
});
