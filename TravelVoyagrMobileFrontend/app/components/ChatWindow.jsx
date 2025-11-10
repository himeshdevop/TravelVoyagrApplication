// /app/components/ChatWindow.jsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system/legacy';
import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Linking,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import io from 'socket.io-client';

import { Ionicons } from '@expo/vector-icons';
import { ScreenContext } from './App';
import styles from './styleSheets/ChatWindowStyles';

import { selectBackendBaseUrl } from '../../redux/backendAddressSlice';




export default function ChatWindow() {
  const insets = useSafeAreaInsets();
  const { setScreen } = useContext(ScreenContext);

  const conversationId = useSelector(s => s.selectedChat);
  const otherUser = useSelector(s => s.selectedSearchUser);
  const prevPage = useSelector(s => s.mutualChatPrevPage.page);

  const [me, setMe] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState(null);

  const scrollRef = useRef();
  const webInputRef = useRef(null);

  // derive myId from conversationId
  const [idA, idB] = conversationId?.split('_') || [];
  const myId = idA === otherUser.user_id ? idB : idA;

  const backendBaseUrl = useSelector(selectBackendBaseUrl);

  
  const API =
    Platform.OS === 'web'? 'http://localhost:3000': backendBaseUrl; 

    const socket = io(API);

  const otherAvatarUri = otherUser.profile_picture
    ? `${API}/account/profileImage/${otherUser.profile_picture}`
    : null;

  // load me, join room, fetch history
  useEffect(() => {
    if (!conversationId) return;
    (async () => {
      const token = await AsyncStorage.getItem('sessionToken');
      if (!token) return;

      try {
        const meRes = await fetch(`${API}/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (meRes.ok) setMe(await meRes.json());
      } catch {}

      socket.emit('join', { conversationId });

      setLoading(true);
      try {
        const res = await fetch(
          `${API}/mutual/conversations/${conversationId}/messages`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        const { messages: hist } = await res.json();
        setMessages(Array.isArray(hist) ? hist : []);
      } catch (err) {
        console.error('History load error:', err);
      } finally {
        setLoading(false);
      }
    })();
  }, [conversationId]);

  // realtime events
  useEffect(() => {
    socket.on('new_message', msg => {
      if (msg?.from) {
        setMessages(prev => [...prev, { ...msg, status: msg.status || 'delivered' }]);
      }
    });
    socket.on('message_seen', ({ tsList }) => {
      setMessages(prev =>
        prev.map(m => (tsList.includes(m.ts) ? { ...m, status: 'seen' } : m))
      );
    });
    socket.on('message_deleted', ({ ts }) => {
      setMessages(prev => prev.filter(m => m.ts !== ts));
    });
    return () => {
      socket.off('new_message');
      socket.off('message_seen');
      socket.off('message_deleted');
    };
  }, []);

  // auto-scroll
  useEffect(() => {
    scrollRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  // mark seen
  useEffect(() => {
    const unseen = messages
      .filter(m => m.from !== myId && m.status !== 'seen')
      .map(m => m.ts);
    if (unseen.length) {
      socket.emit('message_seen', { conversationId, tsList: unseen });
    }
  }, [messages]);

  // pick file (mobile + web)
  const pickFile = async () => {
    if (Platform.OS === 'web') {
      webInputRef.current?.click();
      return;
    }
    try {
      const res = await DocumentPicker.getDocumentAsync({
        type: ['*/*'],
        copyToCacheDirectory: true,
      });
      if (res.canceled) return;
      const doc = res.assets?.[0] ?? res;
      let { uri, name, mimeType } = doc;
      if (Platform.OS === 'android' && uri.startsWith('content://')) {
        const dest = FileSystem.cacheDirectory + name;
        await FileSystem.copyAsync({ from: uri, to: dest });
        uri = dest;
      }
      const info = await FileSystem.getInfoAsync(uri);
      if (info.size > 25 * 1024 * 1024) {
        return Alert.alert('Too large', 'Max 25 MB.');
      }
      if (!mimeType) {
        const ext = name.split('.').pop().toLowerCase();
        const map = {
          jpg: 'image/jpeg',
          jpeg: 'image/jpeg',
          png: 'image/png',
          gif: 'image/gif',
          pdf: 'application/pdf',
        };
        mimeType = map[ext] || 'application/octet-stream';
      }
      setFile({ uri, name, size: info.size, mimeType, webFile: doc });
    } catch (err) {
      Alert.alert('Error picking file', err.message);
    }
  };
  const onWebFileChange = e => {
    const f = e.target.files[0];
    if (!f) return;
    if (f.size > 25 * 1024 * 1024) {
      return Alert.alert('Too large', 'Max 25 MB.');
    }
    const url = URL.createObjectURL(f);
    setFile({ uri: url, name: f.name, size: f.size, mimeType: f.type, webFile: f });
  };

  // send text or media
  const send = async () => {
    if (!text.trim() && !file) return;
    setLoading(true);
    try {
      const token = await AsyncStorage.getItem('sessionToken');
      if (file) {
        const form = new FormData();
        if (Platform.OS === 'web' && file.webFile) {
          form.append('file', file.webFile);
        } else {
          form.append('file', { uri: file.uri, name: file.name, type: file.mimeType });
        }
        const resp = await fetch(
          `${API}/mutual/conversations/${conversationId}/media`,
          { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: form }
        );
        if (!resp.ok) throw new Error('Upload failed');
        setFile(null);
      } else {
        const resp = await fetch(
          `${API}/mutual/conversations/${conversationId}/messages`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ text }),
          }
        );
        if (!resp.ok) throw new Error('Send failed');
        setText('');
      }
    } catch (err) {
      Alert.alert('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  // delete message (only my own) with confirm
  const confirmDeleteMessage = (ts) => {
    Alert.alert(
      'Delete message',
      'Delete this message for everyone?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => deleteMessage(ts) },
      ],
      { cancelable: true }
    );
  };

  const deleteMessage = async (ts) => {
    try {
      const token = await AsyncStorage.getItem('sessionToken');
      const resp = await fetch(
        `${API}/mutual/conversations/${conversationId}/messages/${encodeURIComponent(ts)}`,
        { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } }
      );
      const body = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        throw new Error(body.error || 'Failed to delete message');
      }
      //update (socket will also broadcast)
      setMessages(prev => prev.filter(m => m.ts !== ts));
    } catch (err) {
      Alert.alert('Error', err.message);
    }
  };

  const handleDownload = async (mediaUrl, filename, mimeType) => {
    const url = `${API}${mediaUrl}`;

    if (Platform.OS === 'web') {
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      return;
    }

    try {
      const tmpUri = FileSystem.cacheDirectory + filename;
      await FileSystem.downloadAsync(url, tmpUri);

      if (Platform.OS === 'android') {
        const { granted, directoryUri } =
          await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync();
        if (!granted || !directoryUri) {
          Alert.alert('Permission required', 'Cannot save without permission.');
          return;
        }

        const safeMime = mimeType || 'application/octet-stream';
        const destUri = await FileSystem.StorageAccessFramework.createFileAsync(
          directoryUri,
          filename,
          safeMime
        );

        const b64 = await FileSystem.readAsStringAsync(tmpUri, {
          encoding: FileSystem.EncodingType.Base64,
        });

        await FileSystem.StorageAccessFramework.writeAsStringAsync(
          destUri,
          b64,
          { encoding: FileSystem.EncodingType.Base64 }
        );

        Alert.alert('Downloaded', `Saved to ${destUri}`);
      } else {
        const destUri = FileSystem.documentDirectory + filename;
        await FileSystem.moveAsync({ from: tmpUri, to: destUri });
        Alert.alert('Downloaded', `Saved to ${destUri}`);
      }
    } catch (err) {
      console.error('Download error:', err);
      Alert.alert('Error', 'Could not download file.');
    }
  };

  const renderTicks = status => (
    <View style={tickStyles.container}>
      <Ionicons
        name="checkmark"
        size={14}
        color={status === 'seen' ? '#007AFF' : '#999'}
        style={{ marginRight: -6 }}
      />
      <Ionicons name="checkmark" size={14} color={status === 'seen' ? '#007AFF' : '#999'} />
    </View>
  );

  // format date helper
const formatDate = (ts) => {
  const date = new Date(ts);
  return date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};


  const phoneNumber = otherUser.contact_number;

  return (
    <View style={styles.container}>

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
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => setScreen(prevPage)}
        >
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          {/* Profile image */}
          {otherAvatarUri ? (
            <Image source={{ uri: otherAvatarUri }} style={styles.headerAvatar} />
          ) : (
            <Ionicons name="person-circle" size={40} color="#555" />
          )}

          {/* Text info */}
          <View style={styles.headerText}>
            <Text style={styles.recipientUsername}>{otherUser.username}</Text>
            <Text style={styles.recipientFullName}>
              {otherUser.first_name} {otherUser.last_name}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.callButton}
          onPress={() => Linking.openURL(`tel:${phoneNumber}`)}
        >
          <Ionicons name="call" size={24} color="#007AFF" />
        </TouchableOpacity>
      </View>

      {/* Messages */}
      <View style={{ flex: 1 }}>
        <ScrollView
  ref={scrollRef}
  style={{ flex: 1 }}
contentContainerStyle={{
  flexGrow: 1,
  justifyContent: messages.length ? 'flex-start' : 'flex-end',
  paddingHorizontal: 8,
  paddingBottom: 80,
}}

>
          {messages.map((item, idx) => {
            const msgDate = formatDate(item.ts);
            const prevDate = idx > 0 ? formatDate(messages[idx - 1].ts) : null;
            const showDateDivider = msgDate !== prevDate;
            const isMe = item.from === myId;
            const name = (item.originalName || '').toLowerCase();

            return (
              <React.Fragment key={idx}>
                {showDateDivider && (
                  <View style={styles.dateDivider}>
                    <Text style={styles.dateDividerText}>{msgDate}</Text>
                  </View>
                )}

                <View
                  style={[styles.messageRow, isMe ? styles.rowRight : styles.rowLeft]}
                >
                  {!isMe && (
                    <Image
                      source={
                        otherAvatarUri
                          ? { uri: otherAvatarUri }
                          : require('../icons/userAvatar.png')
                      }
                      style={styles.bubbleAvatar}
                    />
                  )}

                  {isMe ? (
                    <TouchableWithoutFeedback onLongPress={() => confirmDeleteMessage(item.ts)}>
                      <View style={[styles.bubble, isMe ? styles.myBubble : styles.theirBubble]}>
                        {item.text ? (
                          <Text style={styles.bubbleTxt}>{item.text}</Text>
                        ) : /\.(jpe?g|png|gif|webp)$/i.test(name) ? (
                          <TouchableOpacity
                            onPress={() =>
                              handleDownload(item.mediaUrl, item.originalName, item.mimeType)
                            }
                          >
                            <Image
                              source={{ uri: `${API}${item.mediaUrl}` }}
                              style={styles.mediaPreview}
                              resizeMode="cover"
                            />
                            <Text style={styles.mediaName}>{item.originalName}</Text>
                          </TouchableOpacity>
                        ) : /\.pdf$/i.test(name) ? (
                          <TouchableOpacity
                            style={styles.pdfContainer}
                            onPress={() =>
                              handleDownload(
                                item.mediaUrl,
                                item.originalName,
                                'application/pdf'
                              )
                            }
                          >
                            <Ionicons name="document-text-outline" size={48} color="#555" />
                            <Text style={styles.mediaName}>{item.originalName}</Text>
                          </TouchableOpacity>
                        ) : item.mediaUrl ? (
                          <TouchableOpacity
                            onPress={() =>
                              handleDownload(item.mediaUrl, item.originalName, item.mimeType)
                            }
                          >
                            <Text style={styles.mediaLink}>
                              {item.originalName || 'Attachment'}
                            </Text>
                          </TouchableOpacity>
                        ) : null}
                        <View style={styles.metaRow}>
                          <Text style={styles.timestamp}>
                                {new Date(item.ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </Text>

                          {isMe && renderTicks(item.status)}
                        </View>
                      </View>
                    </TouchableWithoutFeedback>
                  ) : (
                    <View style={[styles.bubble, isMe ? styles.myBubble : styles.theirBubble]}>
                      {item.text ? (
                        <Text style={styles.bubbleTxt}>{item.text}</Text>
                      ) : /\.(jpe?g|png|gif|webp)$/i.test(name) ? (
                        <TouchableOpacity
                          onPress={() =>
                            handleDownload(item.mediaUrl, item.originalName, item.mimeType)
                          }
                        >
                          <Image
                            source={{ uri: `${API}${item.mediaUrl}` }}
                            style={styles.mediaPreview}
                            resizeMode="cover"
                          />
                          <Text style={styles.mediaName}>{item.originalName}</Text>
                        </TouchableOpacity>
                      ) : /\.pdf$/i.test(name) ? (
                        <TouchableOpacity
                          style={styles.pdfContainer}
                          onPress={() =>
                            handleDownload(item.mediaUrl, item.originalName, 'application/pdf')
                          }
                        >
                          <Ionicons name="document-text-outline" size={48} color="#555" />
                          <Text style={styles.mediaName}>{item.originalName}</Text>
                        </TouchableOpacity>
                      ) : item.mediaUrl ? (
                        <TouchableOpacity
                          onPress={() =>
                            handleDownload(item.mediaUrl, item.originalName, item.mimeType)
                          }
                        >
                          <Text style={styles.mediaLink}>
                            {item.originalName || 'Attachment'}
                          </Text>
                        </TouchableOpacity>
                      ) : null}
                      <View style={styles.metaRow}>
                        <Text style={styles.timestamp}>
  {new Date(item.ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
</Text>

                        {isMe && renderTicks(item.status)}
                      </View>
                    </View>
                  )}
                </View>
              </React.Fragment>
            );
          })}
        </ScrollView>
      </View>

      {/* File preview */}
      {file && (
        <View style={previewStyles.preview}>
          {file.mimeType?.startsWith('image/') ? (
            <Image source={{ uri: file.uri }} style={previewStyles.image} />
          ) : (
            <Ionicons name="document-text-outline" size={32} color="#555" />
          )}
          <View style={previewStyles.info}>
            <Text style={previewStyles.name}>{file.name}</Text>
            <Text style={previewStyles.size}>{(file.size / 1024).toFixed(1)} KB</Text>
          </View>
        </View>
      )}

      {/* Input bar */}
      <View style={[styles.inputRow, { paddingBottom: insets.bottom || 8 }]}>

        <TouchableOpacity onPress={pickFile} style={styles.attachBtn}>
          <Ionicons name="attach" size={24} color="#555" />
        </TouchableOpacity>
        <TextInput
          style={styles.input}
          placeholder="Type a message…"
          value={text}
          onChangeText={setText}
        />
        <TouchableOpacity style={styles.sendBtn} onPress={send} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.sendTxt}>Send</Text>}
        </TouchableOpacity>
      </View>
    </View>
  );

}

const previewStyles = StyleSheet.create({
  preview: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderColor: '#ddd',
  },
  image: { width: 60, height: 60, borderRadius: 4 },
  info: { flex: 1, marginHorizontal: 8 },
  name: { fontSize: 14, fontWeight: '500' },
  size: { fontSize: 12, color: '#666' },
});

const tickStyles = StyleSheet.create({
  container: { flexDirection: 'row', marginLeft: 6, alignItems: 'center' },
});
