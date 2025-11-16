// src/components/SearchDropdown.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { View, TextInput, FlatList, TouchableOpacity, Text, StyleSheet } from 'react-native';
import debounce from 'lodash.debounce';
import { fetchInventory } from '../services/config/api';

export function SearchDropdown({ onSelect, placeholder = 'Search item...' }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const doSearch = async (q) => {
    setLoading(true);
    const items = await fetchInventory(q);
    console.log('Search results:', items);
    setResults(items);
    setLoading(false);
  };

  // debounce to reduce requests
  const debouncedSearch = useCallback(debounce(doSearch, 300), []);

  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }
    debouncedSearch(query);
    return () => debouncedSearch.cancel();
  }, [query]);

  return (
    <View style={{ width: '100%' }}>
      <TextInput
        placeholder={placeholder}
        style={styles.input}
        value={query}
        onChangeText={setQuery}
      />

      {results.length > 0 && (
        <FlatList
          data={results}
          keyExtractor={(item, idx) => (item['Item Code'] || item['Item Name'] || idx) + String(idx)}
          style={styles.dropdown}
          keyboardShouldPersistTaps="handled"
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.row} onPress={() => { onSelect(item); setQuery(item['Item Name'] || item['item_name'] || ''); setResults([]); }}>
              <Text style={styles.itemTitle}>{item['Item Name'] || item['item_name'] || 'Untitled'}</Text>
              <Text style={styles.itemSub}>{`Qty: ${item['Quantity'] ?? item['Qty'] ?? item['quantity'] ?? ''}`}</Text>
            </TouchableOpacity>
          )}
        />
      )}

      {loading && <Text style={{ padding: 8 }}>Searching...</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 8,
  },
  dropdown: {
    maxHeight: 240, backgroundColor: '#fff', borderWidth: 1, borderColor: '#ddd', marginTop: 4, borderRadius: 8,
  },
  row: { padding: 12, borderBottomWidth: 1, borderBottomColor: '#eee' },
  itemTitle: { fontSize: 16 },
  itemSub: { fontSize: 12, color: '#666' },
});
