import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Colors, Spacing } from '../styles/theme';

const WeatherCard = ({ data, onSave, isSaved }) => {
  const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.city}>{data.name}, {data.sys.country}</Text>
        <TouchableOpacity onPress={onSave} style={styles.saveBtn}>
          <Text style={{ fontSize: 24 }}>{isSaved ? '⭐' : '☆'}</Text>
        </TouchableOpacity>
      </View>
      
      <Image source={{ uri: iconUrl }} style={styles.weatherIcon} />
      <Text style={styles.temp}>{Math.round(data.main.temp)}°C</Text>
      <Text style={styles.desc}>{data.weather[0].description}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    padding: 30,
    borderRadius: Spacing.borderRadius,
    alignItems: 'center',
    width: '100%',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
    marginBottom: 10,
  },
  saveBtn: {
    padding: 5,
  },
  city: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.darkText,
  },
  weatherIcon: {
    width: 120,
    height: 120,
  },
  temp: {
    fontSize: 70,
    fontWeight: 'bold',
    color: Colors.mainBlue,
    marginVertical: 0,
  },
  desc: {
    fontSize: 20,
    textTransform: 'capitalize',
    color: Colors.gray,
    marginBottom: 10,
  },
});

export default WeatherCard;