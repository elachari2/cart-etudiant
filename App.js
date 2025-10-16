import React from 'react';
import { Image, StyleSheet, View, Text } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      
      <View style={styles.card}>
        
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Image
              source={require('./assets/emsi_logo.png')}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>
          <View style={styles.schoolInfo}>
            <Text style={styles.schoolName}>Student Card App</Text>
            <Text style={styles.schoolName}>EMSI CENTRE</Text>
          </View>
        </View>

        
        <View style={styles.separator} />

        
        <View style={styles.info}>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Nom :</Text>
            <Text style={styles.value}>Elachari</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Prénom :</Text>
            <Text style={styles.value}>Zoubida</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Année universitaire :</Text>
            <Text style={styles.value}>2025 / 2026</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f2f5',
    paddingHorizontal: 20,
  },
  mainTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2d6a63ff',
    marginBottom: 30,
    textAlign: 'center',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 25,
    width: '100%',
    maxWidth: 350,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  logoContainer: {
    marginRight: 15,
  },
  logo: {
    width: 80,
    height: 80,
  },
  schoolInfo: {
    flex: 1,
  },
  schoolName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#3e6e6fff',
    marginBottom: 5,
  },
  recognized: {
    fontSize: 14,
    color: '#7f8c8d',
    fontWeight: '500',
  },
  recognizedText: {
    fontSize: 14,
    color: '#13385cff',
    fontWeight: 'bold',
  },
  separator: {
    height: 1,
    backgroundColor: '#ecf0f1',
    marginVertical: 15,
  },
  info: {
    marginTop: 10,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingVertical: 5,
  },
  label: {
    fontSize: 16,
    color: '#7f878dff',
    fontWeight: '500',
    flex: 1,
  },
  value: {
    fontSize: 16,
    color: '#1279e1ff',
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'left',
  },
});