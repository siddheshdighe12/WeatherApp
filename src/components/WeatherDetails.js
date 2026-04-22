import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Spacing } from '../styles/theme';

const DetailItem = ({ label, value, icon }) => (
  <View style={styles.item}>
    <View style={styles.labelRow}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
    <Text style={styles.value}>{value}</Text>
  </View>
);

const WeatherDetails = ({ data }) => {
  // Convert UNIX timestamp to readable time (e.g., 06:30 AM)
  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <View style={styles.grid}>
      <DetailItem label="Humidity" value={`${data.main.humidity}%`} icon="💧" />
      <DetailItem label="Wind" value={`${data.wind.speed} m/s`} icon="🌬️" />
      <DetailItem label="Pressure" value={`${data.main.pressure} hPa`} icon=" " />
      <DetailItem label="Visibility" value={`${data.visibility / 1000} km`} icon="👁️" />
      <DetailItem label="Sunrise" value={formatTime(data.sys.sunrise)} icon="🌅" />
      <DetailItem label="Sunset" value={formatTime(data.sys.sunset)} icon="🌇" />
    </View>
  );
};

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap', // This allows items to wrap to the next line (creating the grid)
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 20,
  },
  item: {
    backgroundColor: Colors.white,
    width: '48%', // Almost half width to allow for a small gap in between
    padding: 15,
    borderRadius: Spacing.borderRadius,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  icon: {
    fontSize: 16,
    marginRight: 5,
  },
  label: {
    fontSize: 12,
    color: Colors.gray,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  value: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.darkText,
  },
});

export default WeatherDetails;