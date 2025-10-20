import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function EventLogsScreen({ navigation }) {
  const eventData = [
    {
      id: 1,
      title: 'Fight Detection',
      icon: 'boxing-glove',
      type: 'MaterialCommunityIcons',
      date: '2025-07-26 14:30',
    },
    {
      id: 2,
      title: 'Smoking Detected',
      icon: 'smoking',
      type: 'MaterialCommunityIcons',
      date: '2025-07-26 14:30',
    },
    {
      id: 3,
      title: 'Both Detected',
      icon: 'alert',
      type: 'MaterialCommunityIcons',
      date: '2025-07-26 14:30',
    },
  ];

  const renderIcon = (icon, type, color = '#000', size = 40) => {
    switch (type) {
      case 'MaterialCommunityIcons':
        return <MaterialCommunityIcons name={icon} size={size} color={color} />;
      case 'Ionicons':
        return <Ionicons name={icon} size={size} color={color} />;
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Transparent status bar */}
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      {/* Curved Gradient Header */}
      <LinearGradient colors={['#0f9d58', '#00994c']} style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={26} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Event Logs</Text>
      </LinearGradient>

      {/* Scrollable Content */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.systemTitle}>
          AI-Based University{'\n'}Environment Monitoring System
        </Text>

        {/* Dropdown Placeholder */}
        <View style={styles.dropdown}>
          <Text style={styles.dropdownText}>All Events</Text>
          <Ionicons name="chevron-down" size={22} color="#000" />
        </View>

        {/* Event Cards */}
        {eventData.map((event) => (
          <View key={event.id} style={styles.card}>
            <View style={styles.iconBox}>
              {renderIcon(event.icon, event.type)}
            </View>
            <View style={styles.cardText}>
              <Text style={styles.cardTitle}>{event.title}</Text>
              <Text style={styles.cardDate}>{event.date}</Text>
            </View>
          </View>
        ))}

        <Text style={styles.versionText}>Version 1.0 | © 2025 FYP Project</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },

  // Curved Header
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 140,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    paddingTop: 60, // space for status bar
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 10,
  },
  backButton: { marginRight: 10 },
  headerTitle: { fontSize: 22, fontWeight: '700', color: '#fff' },

  // Content
  scrollContent: {
    padding: 20,
    paddingTop: 140, // space below header
    paddingBottom: 50,
  },
  systemTitle: {
    textAlign: 'center',
    fontSize: 20,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 20,
  },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
    marginBottom: 20,
  },
  dropdownText: { fontSize: 16, color: '#000' },

  // Event Cards
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  iconBox: { marginRight: 20 },
  cardText: { flex: 1 },
  cardTitle: { fontSize: 18, fontWeight: '700', color: '#000' },
  cardDate: { fontSize: 14, color: '#555', marginTop: 3 },

  versionText: {
    textAlign: 'center',
    fontSize: 12,
    color: '#888',
    marginTop: 15,
  },
});
