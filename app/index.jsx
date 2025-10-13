import {
	ScrollView,
	StyleSheet,
	Text,
	View,
	Image,
	TouchableHighlight,
	TouchableOpacity,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import PediatricianHomeVisit from "./components/PediatricianHomeVisit";
import WhyChooseUs from "./components/WhyChooseUs";
import BookWithSimpleSteps from "./components/BookWithSimpleSteps";

import { useRoute } from "@react-navigation/native";
import { trackLead } from "./services/leadTracker";
import Benefits from "./components/Benefits";
import RequestCallback from "./components/RequestCallback";

const PHONE = "+918888888888";
const WHATSAPP_PHONE = "+918888888888";

const Home = () => {
	const route = useRoute();
	const routeName = route?.name;

	async function onWhatsAppPress() {
		// track lead
		await trackLead({
			buttonId: "whatsapp-btn",
			formData,
			routeName,
		});

		// open WhatsApp
		const message = `Hi, I'm ${formData.name || "interested in your service"}`;
		const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
			message
		)}`;
		Linking.openURL(url).catch(err => {
			console.warn("open whatsapp failed", err);
			Alert.alert("Could not open WhatsApp");
		});
	}

	async function onCallPress() {
		await trackLead({
			buttonId: "call-btn",
			formData,
			routeName,
		});

		const url = `tel:${PHONE}`;
		Linking.openURL(url).catch(err => {
			console.warn("call failed", err);
			Alert.alert("Could not start call");
		});
	}

	return (
		<View style={styles.container}>
			<ScrollView showsVerticalScrollIndicator={false}>
				<PediatricianHomeVisit />
				<WhyChooseUs />
				<BookWithSimpleSteps />
				<Benefits />
				<RequestCallback />
			</ScrollView>
			<View
				style={{
					flexDirection: "row",
					justifyContent: "space-around",
					position: "fixed",
					bottom: 0,
					margin: "20",
				}}
			>
				<TouchableOpacity style={styles.callBtns}>
					<Text style={styles.collBtnText}>WhatsApp</Text>
				</TouchableOpacity>
				<TouchableOpacity style={styles.callBtns}>
					<Text style={styles.collBtnText}>Call</Text>
				</TouchableOpacity>
			</View>
		</View>
	);
};
export default Home;

const styles = StyleSheet.create({
	container: {
		flex: 1,
		padding: 10,
	},

	titleContainer: {
		flexDirection: "row",
	},

	titleView: {
		width: "50%",
	},

	mainBannerImg: {
		height: "300",
		width: "50%",
	},

	callBtns: {
		backgroundColor: "green",
		width: "45%",
		alignItems: "center",
		justifyContent: "center",
		height: 50,
		borderRadius: 10,
	},

	collBtnText: {
		color: "white",
	},
});
