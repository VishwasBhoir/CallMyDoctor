// // services/leadTracker.js
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import NetInfo from '@react-native-community/netinfo';
// import { v4 as uuidv4 } from 'uuid';
// // import * as Device from 'expo-device';
// import { Platform, Dimensions } from 'react-native';
// import * as Linking from 'expo-linking';

// // STORAGE KEYS
// const QUEUE_KEY = 'leads_queue';
// const LOG_KEY = 'leads_log';

// // TODO: replace with your endpoint (webhook.site / your API)
// const MOCK_API_URL = 'https://webhook.site/your-unique-id';

// function detectDeviceType() {
//   if (Platform.OS === 'web') {
//     const { width } = Dimensions.get('window');
//     return width >= 900 ? 'desktop' : 'mobile';
//   }
//   return 'mobile';
// }

// async function getPlatformInfo() {
//   try {
//     return {
//       platform: Platform.OS,
//       modelName: Device.modelName || null,
//       deviceName: Device.deviceName || null,
//       osName: Device.osName || null,
//       osVersion: Device.osVersion || null,
//     };
//   } catch (e) {
//     return { platform: Platform.OS };
//   }
// }

// function parseQueryParams(url) {
//   if (!url) return {};
//   const parts = url.split('?');
//   if (parts.length < 2) return {};
//   const query = parts[1].split('#')[0];
//   return query.split('&').reduce((acc, pair) => {
//     if (!pair) return acc;
//     const [k, v] = pair.split('=');
//     if (k) acc[k] = decodeURIComponent(v || '');
//     return acc;
//   }, {});
// }

// async function readJson(key, fallback = []) {
//   const s = await AsyncStorage.getItem(key);
//   return s ? JSON.parse(s) : fallback;
// }
// async function writeJson(key, value) {
//   await AsyncStorage.setItem(key, JSON.stringify(value));
// }

// async function sendLeadToServer(lead) {
//   try {
//     const res = await fetch(MOCK_API_URL, {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(lead),
//     });
//     if (!res.ok) throw new Error('non-2xx');
//     return true;
//   } catch (err) {
//     console.log('send lead failed:', err.message);
//     return false;
//   }
// }

// async function enqueueLead(lead) {
//   const q = await readJson(QUEUE_KEY, []);
//   q.push(lead);
//   await writeJson(QUEUE_KEY, q);
// }

// async function saveToLog(lead) {
//   const log = await readJson(LOG_KEY, []);
//   log.unshift(lead); // newest first
//   await writeJson(LOG_KEY, log);
// }

// export async function flushQueue() {
//   const net = await NetInfo.fetch();
//   if (!net.isConnected) return;
//   const queue = await readJson(QUEUE_KEY, []);
//   for (const lead of [...queue]) {
//     const ok = await sendLeadToServer(lead);
//     if (ok) {
//       // remove lead from queue
//       const newQ = (await readJson(QUEUE_KEY, [])).filter(l => l.id !== lead.id);
//       await writeJson(QUEUE_KEY, newQ);
//     }
//   }
// }

// // Attempt flush when connectivity changes to online
// NetInfo.addEventListener(state => {
//   if (state.isConnected) {
//     flushQueue().catch(() => {});
//   }
// });

// /**
//  * trackLead - Main function to call when user taps whatsapp/call
//  * Params:
//  *  - buttonId: 'whatsapp-btn' | 'call-btn' etc.
//  *  - formData: { name, mobile, childsAge } (optional)
//  *  - routeName: optional react-navigation route.name (string)
//  *  - pageUrl: optional explicit url (for web or deep links)
//  */
// export async function trackLead({ buttonId, formData = {}, routeName = null, pageUrl = null }) {
//   try {
//     // Prefer explicit pageUrl, else initial deep link, else routeName converted to app://route
//     const initialUrl = pageUrl || (await Linking.getInitialURL()) || (routeName ? `app://${routeName}` : null);
//     const utmParams = parseQueryParams(initialUrl);
//     const deviceInfo = await getPlatformInfo();

//     const lead = {
//       id: uuidv4(),
//       timestamp: new Date().toISOString(),
//       pageUrl: initialUrl,
//       routeName: routeName || null,
//       buttonId,
//       utmParams,
//       deviceType: detectDeviceType(),
//       platformInfo: deviceInfo,
//       formData,
//     };

//     // store a local log copy (for debugging / history)
//     await saveToLog(lead);

//     // try to send immediately
//     const sent = await sendLeadToServer(lead);
//     if (!sent) {
//       // offline or failed — queue for retry
//       await enqueueLead(lead);
//     }

//     return { ok: true, lead };
//   } catch (err) {
//     console.error('trackLead error', err);
//     return { ok: false, error: err.message };
//   }
// }

// // helper to read logs / queue if you want to show debug UI
// export async function getLeadsLog() {
//   return readJson(LOG_KEY, []);
// }
// export async function getLeadsQueue() {
//   return readJson(QUEUE_KEY, []);
// }
