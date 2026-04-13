import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

export default function ParentHome({ profiles }) {
  const profileList = profiles && profiles.length ? profiles : [];

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Parent Home</Text>
      <Text style={styles.sub}>Profiles</Text>
      <FlatList
        data={profileList}
        keyExtractor={p => p.id}
        renderItem={({ item }) => (
          <View style={styles.profileRow}>
            <Text style={styles.profileName}>{item.name} ({item.role})</Text>
            <Text style={styles.small}>Allowed apps: {item.allowedApps ? item.allowedApps.join(', ') : '—'}</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.small}>No profiles yet. Use the API to add one.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  heading: { fontSize: 16, fontWeight: '600', marginBottom: 8 },
  sub: { fontSize: 13, color: '#666', marginBottom: 8 },
  profileRow: { padding: 12, borderRadius: 8, backgroundColor: '#f7f7f9', marginBottom: 8 },
  profileName: { fontWeight: '600' },
  small: { fontSize: 12, color: '#444' },
});
