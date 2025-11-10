// // app/components/TripChat.jsx
// import { Ionicons } from '@expo/vector-icons';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import * as DocumentPicker from 'expo-document-picker';
// import * as FileSystem from 'expo-file-system';
// import React, { useContext, useEffect, useRef, useState } from 'react';
// import {
//   ActivityIndicator,
//   Alert,
//   Image,
//   Platform,
//   ScrollView,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   TouchableWithoutFeedback,
//   View,
// } from 'react-native';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import { useSelector } from 'react-redux';
// import io from 'socket.io-client';

// import { selectBackendBaseUrl } from '../../redux/backendAddressSlice';
// import { ScreenContext } from './App';
// import styles from './styleSheets/TripChatStyles';

// export default function TripChat() {
//   const insets = useSafeAreaInsets();
//   const { setScreen } = useContext(ScreenContext);

//   const tripId = useSelector((state) => state.selectedTrip.tripId);

//   const [chatId, setChatId] = useState(null);
//   const [messages, setMessages] = useState([]);
//   const [text, setText] = useState('');
//   const [file, setFile] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [currentUserId, setCurrentUserId] = useState(null);
//   const [userMap, setUserMap] = useState({});
//   const [participants, setParticipants] = useState([]);

//   const backendBaseUrl = useSelector(selectBackendBaseUrl);
//   const API_BASE_URL =
//     Platform.OS === 'web' ? 'http://localhost:3000' : backendBaseUrl;

//   const socket = io(API_BASE_URL);

//   const scrollRef = useRef();
//   const webInputRef = useRef(null);

//   // derive chatId
//   useEffect(() => {
//     if (tripId) setChatId(`trip_${tripId}`);
//   }, [tripId]);

//   // load current user
//   useEffect(() => {
//     (async () => {
//       try {
//         const token = await AsyncStorage.getItem('sessionToken');
//         if (!token) return;
//         const res = await fetch(`${API_BASE_URL}/auth/me`, {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         if (res.ok) {
//           const me = await res.json();
//           setCurrentUserId(me.user_id);
//         }
//       } catch (err) {
//         console.error('Error loading me:', err);
//       }
//     })();
//   }, []);

//   // load participants
//   useEffect(() => {
//   if (!tripId) return;
//   (async () => {
//     try {
//       const res = await fetch(`${API_BASE_URL}/trips/${tripId}`);
//       if (!res.ok) return;
//       const data = await res.json();
//       const parts = Array.isArray(data.trip_participants)
//         ? data.trip_participants
//         : JSON.parse(data.trip_participants || '[]');

//       // Fetch details for each participant
//       const partDetails = await Promise.all(
//         parts.map(async (uid) => {
//           try {
//             const r = await fetch(`${API_BASE_URL}/account/details?user_id=${uid}`);
//             if (r.ok) {
//               return await r.json(); // { user_id, username, profile_picture }
//             }
//           } catch {}
//           return null;
//         })
//       );

//       setParticipants(partDetails.filter(Boolean));
//     } catch (err) {
//       console.error('Error fetching participants:', err);
//     }
//   })();
// }, [tripId]);


//   // join + load history
//   useEffect(() => {
//     if (!chatId || !currentUserId) return;

//     socket.emit('join', { conversationId: chatId });

//     (async () => {
//       try {
//         const token = await AsyncStorage.getItem('sessionToken');
//         const res = await fetch(`${API_BASE_URL}/group/${chatId}/messages`, {
//           headers: token ? { Authorization: `Bearer ${token}` } : {},
//         });
//         const data = await res.json();
//         const msgs = Array.isArray(data?.messages) ? data.messages : [];
//         setMessages(msgs);

//         const uniqueIds = [...new Set(msgs.map((m) => m.user_id))];
//         await fetchUserDetails(uniqueIds);

//         await markSeen();
//       } catch (err) {
//         console.error('Group history load error:', err);
//       }
//     })();

//     const onNew = async (msg) => {
//       setMessages((prev) => {
//         if (prev.find((m) => m.id === msg.id)) return prev;
//         return [...prev, msg];
//       });
//       await fetchUserDetails([msg.user_id]);
//       if (msg.user_id !== currentUserId) {
//         await markSeen();
//       }
//     };

//     const onSeen = ({ user_id, messageIds }) => {
//       if (!messageIds || messageIds.length === 0) return;
//       setMessages((prev) =>
//         prev.map((m) => {
//           if (messageIds.includes(m.id)) {
//             if (!m.seen_by) m.seen_by = [];
//             if (!m.seen_by.includes(user_id)) {
//               return { ...m, seen_by: [...m.seen_by, user_id] };
//             }
//           }
//           return m;
//         })
//       );
//     };

//     socket.on('new_message', onNew);
//     socket.on('messages_seen', onSeen);

//     return () => {
//       socket.off('new_message', onNew);
//       socket.off('messages_seen', onSeen);
//     };
//   }, [chatId, currentUserId]);

//   // auto scroll
//   useEffect(() => {
//     scrollRef.current?.scrollToEnd({ animated: true });
//   }, [messages]);

//   useEffect(() => {
//   socket.on('new_message', msg => {
//     setMessages(prev => [...prev, msg]);
//   });

//   socket.on('message_deleted', ({ id }) => {
//     setMessages(prev => prev.filter(m => m.id !== id));
//   });

//   return () => {
//     socket.off('new_message');
//     socket.off('message_deleted');
//   };
// }, []);


//   // mark seen
//   const markSeen = async () => {
//     try {
//       if (chatId && currentUserId) {
//         await fetch(`${API_BASE_URL}/group/${chatId}/seen`, {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify({ user_id: currentUserId }),
//         });
//       }
//     } catch (err) {
//       console.error('Error marking seen:', err);
//     }
//   };

//   const confirmDeleteMessage = (id) => {
//   Alert.alert(
//     'Delete message',
//     'Delete this message for everyone?',
//     [
//       { text: 'Cancel', style: 'cancel' },
//       { text: 'Delete', style: 'destructive', onPress: () => deleteMessage(id) },
//     ],
//     { cancelable: true }
//   );
// };


//   // fetch user details
//   const fetchUserDetails = async (ids) => {
//     const missing = ids.filter((id) => id && !userMap[id]);
//     if (missing.length === 0) return;
//     try {
//       const updatedMap = {};
//       for (let id of missing) {
//         try {
//           const res = await fetch(`${API_BASE_URL}/account/details?user_id=${id}`);
//           if (res.ok) {
//             const det = await res.json();
//             updatedMap[id] = {
//               username: det.username,
//               profile_picture: det.profile_picture,
//             };
//           }
//         } catch {}
//       }
//       setUserMap((prev) => ({ ...prev, ...updatedMap }));
//     } catch (err) {
//       console.error('Error fetching user details:', err);
//     }
//   };

//   // pick file
//   const pickFile = async () => {
//     if (Platform.OS === 'web') {
//       webInputRef.current?.click();
//       return;
//     }
//     try {
//       const res = await DocumentPicker.getDocumentAsync({ copyToCacheDirectory: true });
//       if (res.canceled) return;
//       const doc = res.assets?.[0] ?? res;
//       const info = await FileSystem.getInfoAsync(doc.uri);
//       if (info.size > 25 * 1024 * 1024) {
//         return Alert.alert('Too large', 'Max 25 MB.');
//       }
//       setFile({
//         uri: doc.uri,
//         name: doc.name,
//         mimeType: doc.mimeType || 'application/octet-stream',
//         size: info.size,
//         webFile: null,
//       });
//     } catch (err) {
//       Alert.alert('File Picker Error', err.message);
//     }
//   };

//   const onWebFileChange = (e) => {
//     const f = e.target.files?.[0];
//     if (!f) return;
//     if (f.size > 25 * 1024 * 1024) {
//       return Alert.alert('Too large', 'Max 25 MB.');
//     }
//     const url = URL.createObjectURL(f);
//     setFile({
//       uri: url,
//       name: f.name,
//       mimeType: f.type || 'application/octet-stream',
//       size: f.size,
//       webFile: f,
//     });
//   };

//   // handle downloads
//   const handleDownload = async (mediaUrl, filename, mimeType) => {
//     const url = `${API_BASE_URL}${mediaUrl}`;

//     if (Platform.OS === 'web') {
//       const a = document.createElement('a');
//       a.href = url;
//       a.download = filename;
//       document.body.appendChild(a);
//       a.click();
//       document.body.removeChild(a);
//       return;
//     }

//     try {
//       const tmpUri = FileSystem.cacheDirectory + filename;
//       await FileSystem.downloadAsync(url, tmpUri);

//       if (Platform.OS === 'android') {
//         const { granted, directoryUri } =
//           await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync();
//         if (!granted || !directoryUri) {
//           Alert.alert('Permission required', 'Cannot save without permission.');
//           return;
//         }
//         const destUri = await FileSystem.StorageAccessFramework.createFileAsync(
//           directoryUri,
//           filename,
//           mimeType || 'application/octet-stream'
//         );
//         const b64 = await FileSystem.readAsStringAsync(tmpUri, {
//           encoding: FileSystem.EncodingType.Base64,
//         });
//         await FileSystem.StorageAccessFramework.writeAsStringAsync(destUri, b64, {
//           encoding: FileSystem.EncodingType.Base64,
//         });
//         Alert.alert('Downloaded', `Saved to ${destUri}`);
//       } else {
//         const destUri = FileSystem.documentDirectory + filename;
//         await FileSystem.moveAsync({ from: tmpUri, to: destUri });
//         Alert.alert('Downloaded', `Saved to ${destUri}`);
//       }
//     } catch (err) {
//       console.error('Download error:', err);
//       Alert.alert('Error', 'Could not download file.');
//     }
//   };

//   // send
//   const send = async () => {
//     if (!chatId || !currentUserId) {
//       Alert.alert('Not ready', 'Chat room not set or user not loaded');
//       return;
//     }
//     if (!text.trim() && !file) return;

//     setLoading(true);
//     try {
//       const token = await AsyncStorage.getItem('sessionToken');

//       if (file) {
//         const form = new FormData();
//         form.append('file', file.webFile || {
//           uri: file.uri,
//           name: file.name,
//           type: file.mimeType,
//         });
//         form.append('trip_id', String(tripId));
//         form.append('user_id', String(currentUserId));

//         await fetch(`${API_BASE_URL}/group/${chatId}/media`, {
//           method: 'POST',
//           headers: token ? { Authorization: `Bearer ${token}` } : {},
//           body: form,
//         });
//         setFile(null);
//       } else {
//         const body = { trip_id: String(tripId), user_id: String(currentUserId), message: text.trim() };
//         await fetch(`${API_BASE_URL}/group/${chatId}/message`, {
//           method: 'POST',
//           headers: {
//             'Content-Type': 'application/json',
//             ...(token ? { Authorization: `Bearer ${token}` } : {}),
//           },
//           body: JSON.stringify(body),
//         });
//         setText('');
//       }
//     } catch (err) {
//       console.error('Group send error:', err);
//       Alert.alert('Send failed', err.message || 'Unknown');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // render ticks
//   const renderTicks = (msg) => {
//     if (msg.user_id !== currentUserId) return null;
//     const total = participants.length;
//     const seenCount = msg.seen_by ? msg.seen_by.length : 0;
//     const isBlue = total > 1 && seenCount >= total - 1;
//     return (
//       <Text style={{ fontSize: 12, color: isBlue ? '#007AFF' : '#999' }}>
//         ✓✓
//       </Text>
//     );
//   };

//   const formatDate = (ts) => {
//   const d = new Date(ts);
//   return d.toLocaleDateString(undefined, {
//     weekday: 'short',
//     year: 'numeric',
//     month: 'short',
//     day: 'numeric',
//   });
// };

// const deleteMessage = async (id) => {
//   try {
//     const token = await AsyncStorage.getItem('sessionToken');
//     const resp = await fetch(`${API_BASE_URL}/group/${chatId}/messages/${encodeURIComponent(id)}`, {
//       method: 'DELETE',
//       headers: { Authorization: `Bearer ${token}` },
//     });

//     const body = await resp.json().catch(() => ({}));

//     if (!resp.ok) {
//       throw new Error(body.error || 'Failed to delete message');
//     }

//     // Locally remove message immediately
//     setMessages(prev => prev.filter(m => m.id !== id));
//   } catch (err) {
//     Alert.alert('Error', err.message);
//   }
// };



//   return (
//     <View style={styles.container}>
//       {Platform.OS === 'web' && (
//         <input
//           ref={webInputRef}
//           type="file"
//           accept="*/*"
//           style={{ display: 'none' }}
//           onChange={onWebFileChange}
//         />
//       )}

//   <View style={styles.topBar}>
//   <TouchableOpacity style={styles.backButton} onPress={() => setScreen('detailedTrip')}>
//     <Ionicons name="arrow-back" size={24} color="#007AFF" />
//   </TouchableOpacity>

//   <ScrollView
//     horizontal
//     showsHorizontalScrollIndicator={false}
//     contentContainerStyle={{ alignItems: 'center' }}
//     style={{ flex: 1, marginLeft: 8 }}
//   >
//     {participants.map((u) => (
//       <View key={u.user_id} style={{ alignItems: 'center', marginRight: 12 }}>
//         <Image
//           source={
//             u.profile_picture
//               ? { uri: `${API_BASE_URL}/account/profileImage/${u.profile_picture}` }
//               : require('../icons/userAvatar.png')
//           }
//           style={{ width: 36, height: 36, borderRadius: 18 }}
//         />
//         <Text
//           style={{ fontSize: 10, color: '#333', maxWidth: 50, fontWeight: 'bold' }}
//           numberOfLines={1}
//         >
//           {u.username}
//         </Text>
//       </View>
//     ))}
//   </ScrollView>
// </View>



    


//       {/* Messages */}
//       <ScrollView ref={scrollRef} style={styles.chatContainer} contentContainerStyle={{ paddingBottom: 100 }}>
//         {messages.map((m, idx) => {
//   const isMe = m.user_id === currentUserId;
//   const user = userMap[m.user_id] || {};

//   const lower = (m?.mediaUrl || '').toLowerCase();
//   const isImage = /\.(jpe?g|png|gif|webp)$/i.test(lower);
//   const isPdf = /\.pdf$/i.test(lower);

//   const time = m.timestamp
//     ? new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
//     : '';

//   // 👇 add date divider logic
//   const msgDate = formatDate(m.timestamp);
//   const prevDate = idx > 0 ? formatDate(messages[idx - 1].timestamp) : null;
//   const showDateDivider = msgDate !== prevDate;

// return (
//   <React.Fragment key={`${m.id || idx}`}>
//     {showDateDivider && (
//       <View style={styles.dateDivider}>
//         <Text style={styles.dateDividerText}>{msgDate}</Text>
//       </View>
//     )}

//     <View style={[styles.messageRow, isMe ? styles.rowRight : styles.rowLeft]}>
//       {!isMe && (
//         <Image
//           source={
//             user.profile_picture
//               ? { uri: `${API_BASE_URL}/account/profileImage/${user.profile_picture}` }
//               : require('../icons/userAvatar.png')
//           }
//           style={styles.profileImage}
//         />
//       )}

//         <TouchableWithoutFeedback onLongPress={() => confirmDeleteMessage(m.id)}>
//         <View
//           style={[
//             styles.bubble,
//             isMe ? styles.myBubble : styles.theirBubble,
//             isMe ? styles.myBubbleTail : styles.theirBubbleTail, //  tail radius here
//           ]}
//         >
//           {!!user.username && !isMe && (
//             <Text style={styles.username}>{user.username}</Text>
//           )}
//           {!!m.message && <Text style={styles.bubbleTxt}>{m.message}</Text>}

//           {/* Media (image/pdf/file) */}
//           {!!m.mediaUrl && isImage && (
//             <TouchableOpacity
//               onPress={() =>
//                 handleDownload(m.mediaUrl, m.originalName || 'image.jpg', m.mimeType)
//               }
//             >
//               <Image
//                 source={{ uri: `${API_BASE_URL}${m.mediaUrl}` }}
//                 style={styles.mediaPreview}
//                 resizeMode="cover"
//               />
//               <Text style={styles.mediaName}>{m.originalName}</Text>
//             </TouchableOpacity>
//           )}
//           {!!m.mediaUrl && isPdf && (
//             <TouchableOpacity
//               style={styles.pdfContainer}
//               onPress={() =>
//                 handleDownload(m.mediaUrl, m.originalName || 'document.pdf', 'application/pdf')
//               }
//             >
//               <Ionicons name="document-text-outline" size={48} color="#555" />
//               <Text style={styles.mediaName}>{m.originalName}</Text>
//             </TouchableOpacity>
//           )}
//           {!!m.mediaUrl && !isImage && !isPdf && (
//             <TouchableOpacity
//               onPress={() =>
//                 handleDownload(m.mediaUrl, m.originalName || 'file', m.mimeType)
//               }
//             >
//               <Text style={styles.mediaLink}>
//                 📎 {m.originalName || m.mediaUrl.split('/').pop()}
//               </Text>
//             </TouchableOpacity>
//           )}

//           {/* time + ticks */}
//           <View
//             style={{
//               flexDirection: 'row',
//               justifyContent: 'flex-end',
//               alignItems: 'center',
//               marginTop: 4,
//             }}
//           >
//             <Text style={styles.timestamp}>{time}</Text>
//             {renderTicks(m)}
//           </View>
//         </View>
//       </TouchableWithoutFeedback>
//     </View>
//   </React.Fragment>
// );


// })}

//       </ScrollView>

//       {/* File preview */}
//       {file && (
//         <View style={{ flexDirection: 'row', alignItems: 'center', padding: 8, backgroundColor: '#fff', borderTopWidth: 1, borderColor: '#ddd' }}>
//           {file.mimeType?.startsWith('image/') ? (
//             <Image source={{ uri: file.uri }} style={{ width: 60, height: 60, borderRadius: 4 }} />
//           ) : (
//             <Ionicons name="document-text-outline" size={32} color="#555" />
//           )}
//           <View style={{ flex: 1, marginHorizontal: 8 }}>
//             <Text style={{ fontSize: 14, fontWeight: '500' }}>{file.name}</Text>
//             <Text style={{ fontSize: 12, color: '#666' }}>
//               {(file.size / 1024).toFixed(1)} KB
//             </Text>
//           </View>
//         </View>
//       )}

//       {/* Input row */}
// <View style={[styles.inputRow, { paddingBottom: Math.min(insets.bottom, 6) }]} >


//         <TouchableOpacity onPress={pickFile} style={styles.attachBtn}>
//           <Ionicons name="attach" size={24} color="#555" />
//         </TouchableOpacity>
//         <TextInput
//           style={styles.input}
//           placeholder="Type a message…"
//           value={text}
//           onChangeText={setText}
//         />
//         <TouchableOpacity
//           onPress={send}
//           style={styles.sendBtn}
//           disabled={loading || !chatId || (!text.trim() && !file)}
//         >
//           {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.sendTxt}>Send</Text>}
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// }
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import io from 'socket.io-client';
import { selectBackendBaseUrl } from '../../redux/backendAddressSlice';
import { ScreenContext } from './App';
import styles from './styleSheets/TripChatStyles';
import { useTheme } from './useTheme'; // ✅ added

export default function TripChat() {
  const { theme } = useTheme(); // ✅ theme hook
  const insets = useSafeAreaInsets();
  const { setScreen } = useContext(ScreenContext);

  const tripId = useSelector((state) => state.selectedTrip.tripId);

  const [chatId, setChatId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [currentUserId, setCurrentUserId] = useState(null);
  const [userMap, setUserMap] = useState({});
  const [participants, setParticipants] = useState([]);

  const backendBaseUrl = useSelector(selectBackendBaseUrl);
  const API_BASE_URL =
    Platform.OS === 'web' ? 'http://localhost:3000' : backendBaseUrl;

  const socket = io(API_BASE_URL);
  const scrollRef = useRef();
  const webInputRef = useRef(null);

  useEffect(() => {
    if (tripId) setChatId(`trip_${tripId}`);
  }, [tripId]);

  useEffect(() => {
    (async () => {
      try {
        const token = await AsyncStorage.getItem('sessionToken');
        if (!token) return;
        const res = await fetch(`${API_BASE_URL}/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const me = await res.json();
          setCurrentUserId(me.user_id);
        }
      } catch (err) {
        console.error('Error loading me:', err);
      }
    })();
  }, []);

  // load participants
  useEffect(() => {
    if (!tripId) return;
    (async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/trips/${tripId}`);
        if (!res.ok) return;
        const data = await res.json();
        const parts = Array.isArray(data.trip_participants)
          ? data.trip_participants
          : JSON.parse(data.trip_participants || '[]');
        const partDetails = await Promise.all(
          parts.map(async (uid) => {
            try {
              const r = await fetch(`${API_BASE_URL}/account/details?user_id=${uid}`);
              if (r.ok) return await r.json();
            } catch {}
            return null;
          })
        );
        setParticipants(partDetails.filter(Boolean));
      } catch (err) {
        console.error('Error fetching participants:', err);
      }
    })();
  }, [tripId]);

  // join room + messages
  useEffect(() => {
    if (!chatId || !currentUserId) return;

    socket.emit('join', { conversationId: chatId });

    (async () => {
      try {
        const token = await AsyncStorage.getItem('sessionToken');
        const res = await fetch(`${API_BASE_URL}/group/${chatId}/messages`, {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
        const data = await res.json();
        const msgs = Array.isArray(data?.messages) ? data.messages : [];
        setMessages(msgs);
        const uniqueIds = [...new Set(msgs.map((m) => m.user_id))];
        await fetchUserDetails(uniqueIds);
        await markSeen();
      } catch (err) {
        console.error('Group history load error:', err);
      }
    })();

    const onNew = async (msg) => {
      setMessages((prev) =>
        prev.find((m) => m.id === msg.id) ? prev : [...prev, msg]
      );
      await fetchUserDetails([msg.user_id]);
      if (msg.user_id !== currentUserId) await markSeen();
    };

    const onSeen = ({ user_id, messageIds }) => {
      if (!messageIds?.length) return;
      setMessages((prev) =>
        prev.map((m) =>
          messageIds.includes(m.id)
            ? {
                ...m,
                seen_by: m.seen_by?.includes(user_id)
                  ? m.seen_by
                  : [...(m.seen_by || []), user_id],
              }
            : m
        )
      );
    };

    socket.on('new_message', onNew);
    socket.on('messages_seen', onSeen);

    return () => {
      socket.off('new_message', onNew);
      socket.off('messages_seen', onSeen);
    };
  }, [chatId, currentUserId]);

  useEffect(() => {
    scrollRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  const markSeen = async () => {
    try {
      if (chatId && currentUserId) {
        await fetch(`${API_BASE_URL}/group/${chatId}/seen`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ user_id: currentUserId }),
        });
      }
    } catch (err) {
      console.error('Error marking seen:', err);
    }
  };

  const confirmDeleteMessage = (id) =>
    Alert.alert('Delete message', 'Delete this message for everyone?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteMessage(id) },
    ]);

  const fetchUserDetails = async (ids) => {
    const missing = ids.filter((id) => id && !userMap[id]);
    if (!missing.length) return;
    try {
      const updated = {};
      for (const id of missing) {
        try {
          const res = await fetch(`${API_BASE_URL}/account/details?user_id=${id}`);
          if (res.ok) {
            const det = await res.json();
            updated[id] = {
              username: det.username,
              profile_picture: det.profile_picture,
            };
          }
        } catch {}
      }
      setUserMap((prev) => ({ ...prev, ...updated }));
    } catch (err) {
      console.error('Error fetching user details:', err);
    }
  };

  const pickFile = async () => {
    if (Platform.OS === 'web') return webInputRef.current?.click();
    try {
      const res = await DocumentPicker.getDocumentAsync({ copyToCacheDirectory: true });
      if (res.canceled) return;
      const doc = res.assets?.[0] ?? res;
      const info = await FileSystem.getInfoAsync(doc.uri);
      if (info.size > 25 * 1024 * 1024) return Alert.alert('Too large', 'Max 25 MB.');
      setFile({
        uri: doc.uri,
        name: doc.name,
        mimeType: doc.mimeType || 'application/octet-stream',
        size: info.size,
        webFile: null,
      });
    } catch (err) {
      Alert.alert('File Picker Error', err.message);
    }
  };

  const onWebFileChange = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (f.size > 25 * 1024 * 1024) return Alert.alert('Too large', 'Max 25 MB.');
    const url = URL.createObjectURL(f);
    setFile({
      uri: url,
      name: f.name,
      mimeType: f.type || 'application/octet-stream',
      size: f.size,
      webFile: f,
    });
  };

  const deleteMessage = async (id) => {
    try {
      const token = await AsyncStorage.getItem('sessionToken');
      const resp = await fetch(
        `${API_BASE_URL}/group/${chatId}/messages/${encodeURIComponent(id)}`,
        { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } }
      );
      const body = await resp.json().catch(() => ({}));
      if (!resp.ok) throw new Error(body.error || 'Failed to delete message');
      setMessages((prev) => prev.filter((m) => m.id !== id));
    } catch (err) {
      Alert.alert('Error', err.message);
    }
  };

  const send = async () => {
    if (!chatId || !currentUserId) return Alert.alert('Not ready', 'Chat not set.');
    if (!text.trim() && !file) return;
    setLoading(true);
    try {
      const token = await AsyncStorage.getItem('sessionToken');
      if (file) {
        const form = new FormData();
        form.append('file', file.webFile || { uri: file.uri, name: file.name, type: file.mimeType });
        form.append('trip_id', String(tripId));
        form.append('user_id', String(currentUserId));
        await fetch(`${API_BASE_URL}/group/${chatId}/media`, {
          method: 'POST',
          headers: token ? { Authorization: `Bearer ${token}` } : {},
          body: form,
        });
        setFile(null);
      } else {
        await fetch(`${API_BASE_URL}/group/${chatId}/message`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          body: JSON.stringify({
            trip_id: String(tripId),
            user_id: String(currentUserId),
            message: text.trim(),
          }),
        });
        setText('');
      }
    } catch (err) {
      Alert.alert('Send failed', err.message || 'Unknown');
    } finally {
      setLoading(false);
    }
  };

  const renderTicks = (msg) => {
    if (msg.user_id !== currentUserId) return null;
    const total = participants.length;
    const seenCount = msg.seen_by?.length || 0;
    const isBlue = total > 1 && seenCount >= total - 1;
    return (
      <Text style={{ fontSize: 12, color: isBlue ? theme.accent : theme.subText }}>✓✓</Text>
    );
  };

  const formatDate = (ts) =>
    new Date(ts).toLocaleDateString(undefined, {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar
        barStyle={theme.isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.background}
      />

      {Platform.OS === 'web' && (
        <input
          ref={webInputRef}
          type="file"
          accept="*/*"
          style={{ display: 'none' }}
          onChange={onWebFileChange}
        />
      )}

      {/* Top bar */}
      <View style={[styles.topBar, { backgroundColor: theme.card, borderBottomColor: theme.border }]}>
        <TouchableOpacity style={styles.backButton} onPress={() => setScreen('detailedTrip')}>
          <Ionicons name="arrow-back" size={24} color={theme.accent} />
        </TouchableOpacity>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ alignItems: 'center', flexGrow: 1 }}
          style={{ marginLeft: 8 }}
        >
          {participants.map((u) => (
            <View key={u.user_id} style={{ alignItems: 'center', marginRight: 12 }}>
              <Image
                source={
                  u.profile_picture
                    ? { uri: `${API_BASE_URL}/account/profileImage/${u.profile_picture}` }
                    : require('../icons/userAvatar.png')
                }
                style={{ width: 36, height: 36, borderRadius: 18 }}
              />
              <Text
                style={{ fontSize: 10, color: theme.text, maxWidth: 50, fontWeight: 'bold' }}
                numberOfLines={1}
              >
                {u.username}
              </Text>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Messages */}
      <ScrollView
        ref={scrollRef}
        style={[styles.chatContainer, { backgroundColor: theme.background }]}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {messages.map((m, idx) => {
          const isMe = m.user_id === currentUserId;
          const user = userMap[m.user_id] || {};
          const lower = (m?.mediaUrl || '').toLowerCase();
          const isImage = /\.(jpe?g|png|gif|webp)$/i.test(lower);
          const isPdf = /\.pdf$/i.test(lower);
          const time = m.timestamp
            ? new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            : '';
          const msgDate = formatDate(m.timestamp);
          const prevDate = idx > 0 ? formatDate(messages[idx - 1].timestamp) : null;
          const showDateDivider = msgDate !== prevDate;

          return (
            <React.Fragment key={m.id || idx}>
              {showDateDivider && (
                <View style={styles.dateDivider}>
                  <Text style={[styles.dateDividerText, { color: theme.subText }]}>{msgDate}</Text>
                </View>
              )}
              <View style={[styles.messageRow, isMe ? styles.rowRight : styles.rowLeft]}>
                {!isMe && (
                  <Image
                    source={
                      user.profile_picture
                        ? { uri: `${API_BASE_URL}/account/profileImage/${user.profile_picture}` }
                        : require('../icons/userAvatar.png')
                    }
                    style={styles.profileImage}
                  />
                )}
                <TouchableWithoutFeedback onLongPress={() => confirmDeleteMessage(m.id)}>
                  <View
                    style={[
                      styles.bubble,
                      isMe
                        ? { backgroundColor: theme.accent }
                        : { backgroundColor: theme.card, borderColor: theme.border, borderWidth: 1 },
                    ]}
                  >
                    {!!user.username && !isMe && (
                      <Text style={[styles.username, { color: theme.subText }]}>{user.username}</Text>
                    )}
                    {!!m.message && (
                      <Text
                        style={[
                          styles.bubbleTxt,
                          { color: isMe ? theme.onPrimary : theme.text },
                        ]}
                      >
                        {m.message}
                      </Text>
                    )}
                    {!!m.mediaUrl && isImage && (
                      <TouchableOpacity
                        onPress={() =>
                          handleDownload(m.mediaUrl, m.originalName || 'image.jpg', m.mimeType)
                        }
                      >
                        <Image
                          source={{ uri: `${API_BASE_URL}${m.mediaUrl}` }}
                          style={styles.mediaPreview}
                        />
                        <Text style={[styles.mediaName, { color: theme.subText }]}>
                          {m.originalName}
                        </Text>
                      </TouchableOpacity>
                    )}
                    {!!m.mediaUrl && isPdf && (
                      <TouchableOpacity
                        style={styles.pdfContainer}
                        onPress={() =>
                          handleDownload(
                            m.mediaUrl,
                            m.originalName || 'document.pdf',
                            'application/pdf'
                          )
                        }
                      >
                        <Ionicons name="document-text-outline" size={48} color={theme.subText} />
                        <Text style={[styles.mediaName, { color: theme.subText }]}>
                          {m.originalName}
                        </Text>
                      </TouchableOpacity>
                    )}
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'flex-end',
                        alignItems: 'center',
                        marginTop: 4,
                      }}
                    >
                      <Text
                        style={[
                          styles.timestamp,
                          { color: isMe ? theme.onPrimary : theme.subText },
                        ]}
                      >
                        {time}
                      </Text>
                      {renderTicks(m)}
                    </View>
                  </View>
                </TouchableWithoutFeedback>
              </View>
            </React.Fragment>
          );
        })}
      </ScrollView>

      {/* File preview */}
      {file && (
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            padding: 8,
            backgroundColor: theme.card,
            borderTopWidth: 1,
            borderColor: theme.border,
          }}
        >
          {file.mimeType?.startsWith('image/') ? (
            <Image source={{ uri: file.uri }} style={{ width: 60, height: 60, borderRadius: 4 }} />
          ) : (
            <Ionicons name="document-text-outline" size={32} color={theme.subText} />
          )}
          <View style={{ flex: 1, marginHorizontal: 8 }}>
            <Text style={{ fontSize: 14, fontWeight: '500', color: theme.text }}>{file.name}</Text>
            <Text style={{ fontSize: 12, color: theme.subText }}>
              {(file.size / 1024).toFixed(1)} KB
            </Text>
          </View>
        </View>
      )}

      {/* Input Row */}
      <View
        style={[
          styles.inputRow,
          {
            backgroundColor: theme.card,
            borderTopColor: theme.border,
            borderTopWidth: 1,
            paddingBottom: Math.min(insets.bottom, 6),
          },
        ]}
      >
        <TouchableOpacity onPress={pickFile} style={styles.attachBtn}>
          <Ionicons name="attach" size={24} color={theme.subText} />
        </TouchableOpacity>
        <TextInput
          style={[styles.input, { color: theme.text }]}
          placeholder="Type a message…"
          placeholderTextColor={theme.subText}
          value={text}
          onChangeText={setText}
        />
        <TouchableOpacity
          onPress={send}
          style={[styles.sendBtn, { backgroundColor: theme.accent }]}
          disabled={loading || !chatId || (!text.trim() && !file)}
        >
          {loading ? (
            <ActivityIndicator color={theme.onPrimary} />
          ) : (
            <Text style={[styles.sendTxt, { color: theme.onPrimary }]}>Send</Text>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
