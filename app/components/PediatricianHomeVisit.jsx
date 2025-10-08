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
import { useRoute } from '@react-navigation/native';
import { trackLead } from './../services/leadTracker';

const PHONE = '+97145490700';
const WHATSAPP_PHONE = '+97145490700';

export default function PediatricianHomeVisit() {
	const getData = () => {
		console.log("hii there.");
	};

	return (
		<LinearGradient
			colors={["#f8fafc", "#e0f2fe"]} // soft white → light blue gradient
			style={styles.container}
		>
			<ScrollView contentContainerStyle={styles.scrollContainer}>
				<View style={styles.content}>
					{/* Left Section */}
					<View style={styles.textSection}>
						<Text style={styles.title}>
							Pediatrician Home Visit In Dubai —{"\n"}
							<Text style={styles.highlight}>
								24/7 Expert Child Care At Your Doorstep
							</Text>
						</Text>

						<Text style={styles.description}>
							If your child is unwell, skip the hospital waiting rooms. Call My
							Doctor provides licensed pediatricians at home, 24/7 across
							Dubai—bringing expert care, comfort, and peace of mind directly to
							your family.
						</Text>

						<TouchableOpacity style={styles.button} onPress={getData}>
							<Text style={styles.buttonText}>Book A Pediatrician At Home</Text>
						</TouchableOpacity>
					</View>

					{/* Right Section */}
					<View style={styles.imageSection}>
						<Image
							source={require("./../../assets/main-banner.jpg")}
							style={styles.image}
						/>
					</View>
				</View>
			</ScrollView>
		</LinearGradient>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
	},
	scrollContainer: {
		flexGrow: 1,
		justifyContent: "center",
		padding: 20,
	},
	content: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		flexWrap: "wrap",
	},
	textSection: {
		flex: 1,
		paddingRight: 15,
		minWidth: "50%",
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
