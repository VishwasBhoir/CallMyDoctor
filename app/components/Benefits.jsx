import React from "react";
import {
	View,
	Text,
	Image,
	StyleSheet,
	ScrollView,
	TouchableOpacity,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons, FontAwesome6, Feather, Lucide } from "@expo/vector-icons";

const Benefits = () => {
	return (
		<LinearGradient
			colors={["#05668D", "#028090"]} // Gradient colors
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
					<View>
						<Text style={styles.title}>
							Benefits of Pediatrician at Home Service
						</Text>
						<Text style={styles.shortInfo}>
							At Call My Doctor, your child’s health and safety come first.
							Every pediatrician in our network is DHA-licensed, experienced,
							and trained to handle urgent and routine cases with the highest
							standards of medical care.
						</Text>
					</View>

					<View style={styles.benefitsCardContainer}>
						<View style={styles.benefitsCard}>
							<View style={styles.iconTitleContainer}>
								<View style={styles.icon}>
									<Ionicons name="calendar-outline" size={14} color="white" />
								</View>
								<Text style={styles.benefitsCardTitle}>
									Instant Appointment
								</Text>
							</View>
							<Text style={styles.benefitsText}>
								With our pediatricians by your side, you can get expert care for
								your child at your home, avoiding the hassle of visiting a
								hospital or clinic.
							</Text>
						</View>
						<View style={styles.benefitsCard}>
							<View style={styles.iconTitleContainer}>
								<View style={styles.icon}>
									<Ionicons name="timer-outline" size={14} color="white" />
								</View>
								<Text style={styles.benefitsCardTitle}>
									No Traveling or Waiting
								</Text>
							</View>
							<Text style={styles.benefitsText}>
								With our pediatricians by your side, you can get expert care for
								your child at your home, avoiding the hassle of visiting a
								hospital or clinic.
							</Text>
						</View>
						<View style={styles.benefitsCard}>
							<View style={styles.iconTitleContainer}>
								<View style={styles.icon}>
									<FontAwesome6
										name="hand-holding-heart"
										size={14}
										color="white"
									/>
								</View>
								<Text style={styles.benefitsCardTitle}>
									Expert Pediatric Care
								</Text>
							</View>
							<Text style={styles.benefitsText}>
								With our pediatricians by your side, you can get expert care for
								your child at your home, avoiding the hassle of visiting a
								hospital or clinic.
							</Text>
						</View>
						<View style={styles.benefitsCard}>
							<View style={styles.iconTitleContainer}>
								<View style={styles.icon}>
									<FontAwesome6
										name="hand-holding-heart"
										size={14}
										color="white"
									/>
								</View>
								<Text style={styles.benefitsCardTitle}>Dummy Text New Add</Text>
							</View>
							<Text style={styles.benefitsText}>
								With our pediatricians by your side, you can get expert care for
								your child at your home, avoiding the hassle of visiting a
								hospital or clinic.
							</Text>
						</View>
					</View>
				</ScrollView>
			</View>
		</LinearGradient>
	);
};

export default Benefits;

const styles = StyleSheet.create({
	container: {
		flex: 1,
		padding: 20,
	},
	contentWrapper: {
		flexDirection: "row",
		alignItems: "flex-start",
		justifyContent: "space-between",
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
		color: "#fff",
		fontWeight: "bold",
		marginBottom: 15,
	},
	button: {
		marginTop: 20,
		backgroundColor: "#28a745",
		paddingVertical: 12,
		paddingHorizontal: 20,
		borderRadius: 8,
		alignSelf: "flex-start",
	},
	buttonText: {
		color: "#fff",
		fontWeight: "bold",
		fontSize: 16,
	},

	shortInfo: {
		color: "white",
	},

	benefitsCardContainer: {
		gap: 14,
		marginTop: 20,
	},

	benefitsCard: {
		backgroundColor: "white",
		padding: 30,
		borderRadius: 20,
	},

	benefitsCardTitle: {
		fontSize: 20,
		fontWeight: "bold",
		color: "#028650",
		marginLeft: 10,
	},

	benefitsText: {
		color: "#263238",
		marginTop: 10,
		fontStyle: "italic",
	},

	icon: {
		backgroundColor: "#028650",
		height: 30,
		width: 30,
		justifyContent: "center",
		alignItems: "center",
		padding: 5,
		borderRadius: 50,
	},

	iconTitleContainer: {
		flexDirection: "row",
		alignItems: "center",
	},
});
