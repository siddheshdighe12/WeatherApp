import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Colors, Spacing } from '../styles/theme';

const SavedCityItem = ({ city, onPress, onRemove }) => {
  return (
    <TouchableOpacity 
      style={styles.container} 
      onPress={() => onPress(city)}
    >
      <Text style={styles.cityName}>{city}</Text>
      
      {/* FIX: Changed onRemove to () => onRemove(city) */}
      <TouchableOpacity 
        onPress={() => onRemove(city)} 
        style={styles.removeBtn}
      >
        <Text style={styles.removeText}>✕</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cityName: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.darkText,
    marginRight: 10,
  },
  removeBtn: {
    backgroundColor: '#FFE5E5',
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeText: {
    fontSize: 12,
    color: Colors.error,
    fontWeight: 'bold',
  },
});

export default SavedCityItem;