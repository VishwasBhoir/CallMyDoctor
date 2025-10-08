import React from "react";
import {
	View,
	Text,
	Image,
	TouchableOpacity,
	StyleSheet,
	ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRoute } from "@react-navigation/native";
import { trackLead } from "./../services/leadTracker";

const PHONE = "+97145490700";
const WHATSAPP_PHONE = "+97145490700";

export default function BookWithSimpleSteps() {
	const getData = () => {
		console.log("hii there.");
	};

	return (
		<LinearGradient
			colors={["#f8fafc", "#e0f2fe"]} // soft white → light blue gradient
			style={styles.container}
		>
			<View style={styles.content}>
				{/* Left Section */}
				<View style={styles.textSection}>
					<Text style={styles.title}>
						Book A Pediatrician at Home in 3 Simple Steps
					</Text>

					<Text style={styles.description}>
						Avoid the waiting rooms of crowded hospitals and give your little
						one the luxury of being cured with the best pediatricians in Dubai
						at your home. Follow these three quick and easy steps to book a
						pediatrician’s visit at home.
					</Text>

					<View>
						<View>
							<Text>1. Call Us 24/7 To Schedule A Pediatrician Home Visit</Text>
						</View>
						<View>
							<Text>2. Share Your Location & Doctor Will Reach In 30 Mins</Text>
						</View>
						<View>
							<Text>1. Give Your Child Quality Pediatric Care</Text>
						</View>
					</View>
				</View>
			</View>
		</LinearGradient>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		padding: 20,
		flexDirection: "row",
		justifyContent: "center",
	},
	scrollContainer: {
		flexGrow: 1,
		justifyContent: "center",
		padding: 20,
	},

	textSection: {
		flex: 1,
		paddingRight: 15,
	},
	title: {
		fontSize: 26,
		fontWeight: "bold",
		color: "#047857", // teal-green
		marginBottom: 12,
		lineHeight: 34,
	},
	highlight: {
		color: "#065f46",
	},
	description: {
		fontSize: 15,
		color: "#334155",
		marginBottom: 20,
		lineHeight: 22,
	},
	button: {
		backgroundColor: "#059669",
		paddingVertical: 12,
		paddingHorizontal: 22,
		borderRadius: 8,
		alignSelf: "flex-start",
		shadowColor: "#000",
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.2,
		shadowRadius: 3,
		elevation: 3,
	},
	buttonText: {
		color: "#fff",
		fontWeight: "bold",
		fontSize: 16,
	},
	imageSection: {
		flex: 1,
		alignItems: "center",
	},
	image: {
		width: "100%",
		height: 250,
		borderRadius: 12,
	},
});
