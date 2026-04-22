import React, { useState, useEffect } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, FlatList, TouchableWithoutFeedback } from 'react-native';
import { Colors, Spacing } from '../styles/theme';
import { fetchCitySuggestions } from '../api/weatherService';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    // DEBOUNCE LOGIC: Start a timer every time the user types
    const delayDebounceFn = setTimeout(async () => {
      if (query.length > 2) { // Only search if user typed 3 or more characters
        const results = await fetchCitySuggestions(query);
        setSuggestions(results);
        setShowSuggestions(true);
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    }, 500); // Wait 500ms after the last keystroke

    return () => clearTimeout(delayDebounceFn); // Clear timer if user types again before 500ms
  }, [query]);

  const handleSelectCity = (city) => {
    setQuery(`${city.name}, ${city.country}`); // Set input to selected city
    setShowSuggestions(false);
    onSearch(city.name); // Trigger the main search in App.js
  };

  return (
    <View style={styles.container}>
      {/* TouchableWithoutFeedback allows us to close suggestions when clicking outside */}
      <View style={styles.inputWrapper}>
        <TextInput 
          style={styles.input}
          placeholder="Search City..."
          value={query}
          onChangeText={setQuery}
          placeholderTextColor={Colors.gray}
        />
        <TouchableOpacity style={styles.button} onPress={() => onSearch(query)}>
          <Text style={styles.buttonText}>Search</Text>
        </TouchableOpacity>
      </View>

      {/* Suggestions Dropdown */}
      {showSuggestions && suggestions.length > 0 && (
        <View style={styles.suggestionsContainer}>
          {suggestions.map((item, index) => (
            <TouchableOpacity 
              key={index} 
              style={styles.suggestionItem} 
              onPress={() => handleSelectCity(item)}
            >
              <Text style={styles.suggestionText}>
                {item.name}, {item.state ? `${item.state},` : ''} {item.country}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    zIndex: 10, // Ensures dropdown appears ABOVE other elements
    marginBottom: 20,
  },
  inputWrapper: {
    flexDirection: 'row',
  },
  input: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: 15,
    borderRadius: Spacing.borderRadius,
    fontSize: 16,
    color: Colors.darkText,
    elevation: 2,
  },
  button: {
    backgroundColor: Colors.mainBlue,
    padding: 15,
    borderRadius: Spacing.borderRadius,
    marginLeft: 10,
    justifyContent: 'center',
  },
  buttonText: {
    color: Colors.white,
    fontWeight: 'bold',
  },
  suggestionsContainer: {
    backgroundColor: Colors.white,
    borderRadius: Spacing.borderRadius,
    marginTop: 5,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    overflow: 'hidden', // Keeps children inside rounded corners
  },
  suggestionItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  suggestionText: {
    fontSize: 16,
    color: Colors.darkText,
  },
});

export default SearchBar;