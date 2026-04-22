import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Colors, Spacing } from '../styles/theme';

const ForecastItem = ({ item }) => {
  const date = new Date(item.dt * 1000);
  const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });
  const iconUrl = `https://openweathermap.org/img/wn/${item.weather[0].icon}.png`;

  return (
    <View style={styles.rowCard}>
      <Text style={styles.day}>{dayName}</Text>
      <View style={styles.rightSection}>
        <Image source={{ uri: iconUrl }} style={styles.icon} />
        <Text style={styles.temp}>{Math.round(item.main.temp)}°C</Text>
        <Text style={styles.desc}>{item.weather[0].description}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  rowCard: {
    backgroundColor: Colors.white,
    padding: 15,
    borderRadius: Spacing.borderRadius,
    flexDirection: 'row', // Horizontal layout for the row
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  day: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.darkText,
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    width: 40,
    height: 40,
  },
  temp: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.mainBlue,
    marginLeft: 10,
    width: 50,
    textAlign: 'center',
  },
  desc: {
    fontSize: 14,
    color: Colors.gray,
    textTransform: 'capitalize',
    marginLeft: 10,
    width: 100,
    textAlign: 'right',
  },
});

export default ForecastItem;