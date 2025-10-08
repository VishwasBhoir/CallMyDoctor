import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from "expo-linear-gradient";

const WhyChooseUs = () => {
  return (
    <LinearGradient
      colors={['#05668D', '#028090']} // Gradient colors
      style={styles.container}
    >
      <View style={styles.contentWrapper}>
        {/* Left Image */}
        {/* <Image
          source={require('./assets/doctor_child.png')} // replace with your image path
          style={styles.image}
          resizeMode="cover"
        /> */}

        {/* Right Text Content */}
        <ScrollView contentContainerStyle={styles.textContent}>
          <Text style={styles.title}>Why Choose Our Pediatric Home Visits?</Text>
          <View style={styles.bulletPoint}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>
              24/7 Availability – Doctors available round the clock, including weekends and holidays.
            </Text>
          </View>
          <View style={styles.bulletPoint}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>
              Faster Access – Pediatricians typically reach within 30–60 minutes, depending on location.
            </Text>
          </View>
          <View style={styles.bulletPoint}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>
              Trusted DHA-Certified Doctors – Licensed professionals with pediatric expertise.
            </Text>
          </View>
          <View style={styles.bulletPoint}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>
              Comfort of Home – No stress of travel, queues, or crowded waiting rooms.
            </Text>
          </View>
          <View style={styles.bulletPoint}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>
              Comprehensive Care – From fever & infections to routine check-ups and follow-up care.
            </Text>
          </View>

          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Book Now</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </LinearGradient>
  );
};

export default WhyChooseUs;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  contentWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  image: {
    width: 180,
    height: 250,
    borderRadius: 10,
  },
  textContent: {
    flex: 1,
    paddingLeft: 20,
  },
  title: {
    fontSize: 20,
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 15,
  },
  bulletPoint: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  bullet: {
    color: '#fff',
    fontSize: 16,
    marginRight: 8,
  },
  bulletText: {
    color: '#fff',
    fontSize: 16,
    flex: 1,
  },
  button: {
    marginTop: 20,
    backgroundColor: '#28a745',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
