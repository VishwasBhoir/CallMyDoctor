import React, { useState } from "react";
import {
	View,
	Text,
	TextInput,
	TouchableOpacity,
	StyleSheet,
	Modal,
	ScrollView,
	Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { v4 as uuidv4 } from "uuid";

// For demonstration
const getMockUTM = () => ({
	utm_source: "google",
	utm_campaign: "ad_campaign_1",
});

const RequestCallback = () => {
	const [formData, setFormData] = useState({
		name: "",
		phone: "",
		email: "",
	});
	const [errors, setErrors] = useState({});
	const [modalVisible, setModalVisible] = useState(false);
	const [submittedData, setSubmittedData] = useState(null);

	const validateForm = () => {
		const newErrors = {};
		if (!formData.name.trim()) newErrors.name = "Name is required";
		if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
		else if (!/^\d{10}$/.test(formData.phone))
			newErrors.phone = "Enter a valid 10-digit number";
		if (!formData.email.trim()) newErrors.email = "Email is required";
		else if (!/\S+@\S+\.\S+/.test(formData.email))
			newErrors.email = "Enter a valid email";
		setErrors(newErrors);
		return Object.keys(newErrors).length === 0;
	};

	const handleSubmit = () => {
		if (!validateForm()) return;

		const userRefId = uuidv4();
		const currentUrl = "https://yourapp.page"; // for mobile apps you can pass navigation route
		const buttonId = "request-callback-btn";
		const utmParams = getMockUTM();
		const timestamp = new Date().toISOString();
		const deviceType =
			Platform.OS === "ios" || Platform.OS === "android" ? "mobile" : "desktop";
		const platformInfo = Platform.OS;

		const finalData = {
			userRefId,
			currentUrl,
			buttonId,
			utmParams,
			timestamp,
			deviceType,
			platformInfo,
			formData,
		};

		setSubmittedData(finalData);
		setModalVisible(true);

		// Store locally (mock)
		try {
			localStorage.setItem("callbackData", JSON.stringify(finalData));
		} catch {
			console.log("localStorage not available in React Native");
		}

		// Mock API call simulation
		console.log("Sending data to API:", finalData);
	};

	return (
		<LinearGradient colors={["#F5F5F5", "#87CEEB"]} style={styles.container}>
			<ScrollView contentContainerStyle={styles.innerContainer}>
				<Text style={styles.title}>Request Call Back</Text>
				<Text style={styles.subtitle}>
					Our team will call you shortly to assist with your query
				</Text>

				{/* Name */}
				<TextInput
					style={styles.input}
					placeholder="Name*"
					placeholderTextColor="#ccc"
					value={formData.name}
					onChangeText={text => setFormData({ ...formData, name: text })}
				/>
				{errors.name && <Text style={styles.error}>{errors.name}</Text>}

				{/* Phone */}
				<TextInput
					style={styles.input}
					placeholder="Phone*"
					keyboardType="numeric"
					placeholderTextColor="#ccc"
					value={formData.phone}
					onChangeText={text => setFormData({ ...formData, phone: text })}
				/>
				{errors.phone && <Text style={styles.error}>{errors.phone}</Text>}

				{/* Email */}
				<TextInput
					style={styles.input}
					placeholder="Email*"
					placeholderTextColor="#ccc"
					keyboardType="email-address"
					value={formData.email}
					onChangeText={text => setFormData({ ...formData, email: text })}
				/>
				{errors.email && <Text style={styles.error}>{errors.email}</Text>}

				{/* Submit */}
				<TouchableOpacity style={styles.button} onPress={handleSubmit}>
					<Text style={styles.buttonText}>Request Callback</Text>
				</TouchableOpacity>

				{/* Modal */}
				<Modal
					animationType="slide"
					transparent={true}
					visible={modalVisible}
					onRequestClose={() => setModalVisible(false)}
				>
					<View style={styles.modalOverlay}>
						<View style={styles.modalContainer}>
							<Text style={styles.modalTitle}>Submitted Data</Text>
							<ScrollView>
								<Text style={styles.modalText}>
									{JSON.stringify(submittedData, null, 2)}
								</Text>
							</ScrollView>
							<TouchableOpacity
								onPress={() => setModalVisible(false)}
								style={styles.closeButton}
							>
								<Text style={styles.closeButtonText}>Close</Text>
							</TouchableOpacity>
						</View>
					</View>
				</Modal>
			</ScrollView>
		</LinearGradient>
	);
};

const styles = StyleSheet.create({
	container: {
		flex: 1,
		paddingVertical: 24,
	},
	innerContainer: {
		alignItems: "center",
		justifyContent: "center",
		padding: 20,
		minHeight: "100%",
	},
	title: {
		fontSize: 24,
		fontWeight: "bold",
		color: "#333",
		marginBottom: 10,
		textAlign: "center",
	},
	subtitle: {
		fontSize: 14,
		color: "#e5e5e5",
		textAlign: "center",
		marginBottom: 20,
	},
	input: {
		backgroundColor: "#fff",
		borderRadius: 8,
		width: "100%",
		padding: 12,
		marginBottom: 10,
		color: "#333",
	},
	error: {
		color: "#ffb3b3",
		fontSize: 12,
		alignSelf: "flex-start",
		marginBottom: 5,
	},
	button: {
		backgroundColor: "#004AAD",
		borderRadius: 8,
		paddingVertical: 14,
		paddingHorizontal: 25,
		marginTop: 10,
		width: "100%",
	},
	buttonText: {
		color: "#fff",
		fontSize: 16,
		textAlign: "center",
		fontWeight: "600",
	},
	modalOverlay: {
		flex: 1,
		backgroundColor: "rgba(0,0,0,0.5)",
		justifyContent: "center",
		alignItems: "center",
	},
	modalContainer: {
		backgroundColor: "#fff",
		borderRadius: 12,
		padding: 20,
		width: "85%",
		maxHeight: "80%",
	},
	modalTitle: {
		fontSize: 18,
		fontWeight: "bold",
		marginBottom: 10,
	},
	modalText: {
		fontSize: 13,
		color: "#333",
	},
	closeButton: {
		backgroundColor: "#007F5F",
		borderRadius: 8,
		marginTop: 15,
		padding: 10,
	},
	closeButtonText: {
		color: "#fff",
		textAlign: "center",
		fontWeight: "600",
	},
});

export default RequestCallback;
