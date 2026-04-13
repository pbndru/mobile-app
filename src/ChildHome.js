import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

export default function ChildHome({ profiles }) {
  // show a simplified launcher — use first profile or fallback
  const profile = profiles && profiles.length ? profiles[0] : null;
  const apps = profile ? profile.allowedApps : ['Kids Videos', 'Drawing', 'Math Game'];

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Child Home</Text>
      <FlatList
        data={apps}
        keyExtractor={(item, idx) => idx.toString()}
        numColumns={2}
        renderItem={({ item }) => (
          <View style={styles.tile}>
            <Text style={styles.tileText}>{item}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  heading: { fontSize: 16, fontWeight: '600', marginBottom: 12 },
  tile: { backgroundColor: '#fff7e6', margin: 8, padding: 20, borderRadius: 12, flex: 1, alignItems: 'center' },
  tileText: { fontSize: 14 },
});
