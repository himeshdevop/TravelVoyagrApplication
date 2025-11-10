// import React, { useState } from 'react';
// import {
//   SafeAreaView,
//   View,
//   Text,
//   Image,
//   FlatList,
//   StyleSheet,
//   TextInput,
//   TouchableOpacity,
// } from 'react-native';

// const messages = [
//   {
//     id: '1',
//     sender: 'Samantha',
//     text: 'Can’t wait for the trip!',
//     time: '10:15 AM',
//     image: require('../temporaryTripImages/daniel.jpg'),
//   },
//   {
//     id: '2',
//     sender: 'Ashan',
//     text: 'Who’s bringing snacks?',
//     time: '10:17 AM',
//     image: require('../temporaryTripImages/ashan.jpg'),
//   },
//   {
//     id: '3',
//     sender: 'Mihiri',
//     text: 'I’ll pack some! Also, do we need sleeping bags?',
//     time: '10:20 AM',
//     image: require('../temporaryTripImages/mihiri.jpg'),
//   },
//   {
//     id: '4',
//     sender: 'Daniel',
//     text: 'Let’s finalize the itinerary tonight.',
//     time: '10:22 AM',
//     image: require('../temporaryTripImages/daniel.jpg'),
//   },
//   {
//     id: '5',
//     sender: 'Rajith',
//     text: 'I’m so pumped for this!',
//     time: '10:24 AM',
//     image: require('../temporaryTripImages/rajith.jpg'),
//   },
// ];

// const renderMessage = ({ item }) => (
//   <View style={styles.messageContainer}>
//     <Image source={item.image} style={styles.profilePic} />
//     <View style={styles.messageContent}>
//       <Text style={styles.sender}>{item.sender}</Text>
//       <Text style={styles.text}>{item.text}</Text>
//       <Text style={styles.time}>{item.time}</Text>
//     </View>
//   </View>
// );

// export default function GroupChat() {
//   // Using state to handle text input (dummy functionality)
//   const [message, setMessage] = useState('');

//   return (
//     <SafeAreaView style={styles.safeContainer}>
//       {/* Top header */}
//       <View style={styles.header}>
//         <Text style={styles.groupName}>Vilpattu trip</Text>
//       </View>

//       {/* Chat messages */}
//       <FlatList
//         data={messages}
//         keyExtractor={(item) => item.id}
//         renderItem={renderMessage}
//         contentContainerStyle={styles.chatContainer}
//         style={styles.flatList}
//       />

//       {/* Dummy text input area */}
//       <View style={styles.inputContainer}>
//         <TextInput
//           style={styles.textInput}
//           placeholder="Type a message"
//           value={message}
//           onChangeText={(text) => setMessage(text)}
//         />
//         <TouchableOpacity style={styles.sendButton} onPress={() => { /* Dummy functionality */ }}>
//           <Image source={require('../temporaryTripImages/sendIcon.webp')} style={styles.sendIcon} />
//         </TouchableOpacity>
//       </View>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   safeContainer: {
//     flex: 1,
//     backgroundColor: '#fff',
//   },
//   header: {
//     padding: 16,
//     backgroundColor: '#1976D2',
//     alignItems: 'center',
//   },
//   groupName: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#fff',
//   },
//   chatContainer: {
//     padding: 16,
//     paddingBottom: 70, // extra space for the input area
//   },
//   flatList: {
//     flex: 1,
//   },
//   messageContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 12,
//   },
//   profilePic: {
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     marginRight: 10,
//   },
//   messageContent: {
//     flex: 1,
//   },
//   sender: {
//     fontWeight: 'bold',
//   },
//   text: {
//     fontSize: 16,
//     color: '#333',
//   },
//   time: {
//     fontSize: 12,
//     color: '#999',
//   },
//   inputContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     padding: 8,
//     borderTopWidth: 1,
//     borderColor: '#e0e0e0',
//     backgroundColor: '#f9f9f9',
//   },
//   textInput: {
//     flex: 1,
//     height: 40,
//     paddingHorizontal: 10,
//     backgroundColor: '#fff',
//     borderRadius: 20,
//     borderWidth: 1,
//     borderColor: '#ddd',
//   },
//   sendButton: {
//     marginLeft: 8,
//   },
//   sendIcon: {
//     width: 30,
//     height: 30,
//   },
// });
import { useState } from 'react';
import {
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useTheme } from './useTheme'; // ✅ theme hook added

const messages = [
  {
    id: '1',
    sender: 'Samantha',
    text: 'Can’t wait for the trip!',
    time: '10:15 AM',
    image: require('../temporaryTripImages/daniel.jpg'),
  },
  {
    id: '2',
    sender: 'Ashan',
    text: 'Who’s bringing snacks?',
    time: '10:17 AM',
    image: require('../temporaryTripImages/ashan.jpg'),
  },
  {
    id: '3',
    sender: 'Mihiri',
    text: 'I’ll pack some! Also, do we need sleeping bags?',
    time: '10:20 AM',
    image: require('../temporaryTripImages/mihiri.jpg'),
  },
  {
    id: '4',
    sender: 'Daniel',
    text: 'Let’s finalize the itinerary tonight.',
    time: '10:22 AM',
    image: require('../temporaryTripImages/daniel.jpg'),
  },
  {
    id: '5',
    sender: 'Rajith',
    text: 'I’m so pumped for this!',
    time: '10:24 AM',
    image: require('../temporaryTripImages/rajith.jpg'),
  },
];

export default function GroupChat() {
  const [message, setMessage] = useState('');
  const { theme } = useTheme(); // ✅ theme hook

  const renderMessage = ({ item }) => (
    <View style={[styles.messageContainer, { borderColor: theme.sectionBorder }]}>
      <Image source={item.image} style={styles.profilePic} />
      <View style={styles.messageContent}>
        <Text style={[styles.sender, { color: theme.text }]}>{item.sender}</Text>
        <Text style={[styles.text, { color: theme.text }]}>{item.text}</Text>
        <Text style={[styles.time, { color: theme.subText }]}>{item.time}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.safeContainer, { backgroundColor: theme.background }]}>
      {/* Top header */}
      <View style={[styles.header, { backgroundColor: theme.primary }]}>
        <Text style={[styles.groupName, { color: theme.onPrimary }]}>Vilpattu Trip</Text>
      </View>

      {/* Chat messages */}
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={renderMessage}
        contentContainerStyle={styles.chatContainer}
        style={styles.flatList}
      />

      {/* Message input area */}
      <View
        style={[
          styles.inputContainer,
          { backgroundColor: theme.sectionBackground, borderColor: theme.sectionBorder },
        ]}
      >
        <TextInput
          style={[
            styles.textInput,
            { backgroundColor: theme.inputBackground, color: theme.text, borderColor: theme.sectionBorder },
          ]}
          placeholder="Type a message"
          placeholderTextColor={theme.subText}
          value={message}
          onChangeText={setMessage}
        />
        <TouchableOpacity style={styles.sendButton} onPress={() => {}}>
          <Image
            source={require('../temporaryTripImages/sendIcon.webp')}
            style={styles.sendIcon}
          />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
  },
  header: {
    padding: 16,
    alignItems: 'center',
  },
  groupName: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  chatContainer: {
    padding: 16,
    paddingBottom: 70,
  },
  flatList: {
    flex: 1,
  },
  messageContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 14,
    borderBottomWidth: 0.5,
    paddingBottom: 8,
  },
  profilePic: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  messageContent: {
    flex: 1,
  },
  sender: {
    fontWeight: 'bold',
    fontSize: 15,
  },
  text: {
    fontSize: 16,
    marginTop: 2,
  },
  time: {
    fontSize: 12,
    marginTop: 4,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    borderTopWidth: 1,
  },
  textInput: {
    flex: 1,
    height: 40,
    paddingHorizontal: 10,
    borderRadius: 20,
    borderWidth: 1,
  },
  sendButton: {
    marginLeft: 8,
  },
  sendIcon: {
    width: 28,
    height: 28,
  },
});
