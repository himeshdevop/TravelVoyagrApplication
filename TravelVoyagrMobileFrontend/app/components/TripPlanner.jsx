

// /* TripPlanner.js */
// import { useNavigation } from '@react-navigation/native';
// import { default as React, useContext } from 'react';
// import { Image, SafeAreaView, Text, TouchableOpacity, View } from 'react-native';
// import { ScreenContext } from './App';
// import styles from './styleSheets/TripPlannerStyles';

// // Preload participant images statically for React Native
// const participantImages = [
//   require('../temporaryUserImages/A.png'),
//   require('../temporaryTripImages/mihiri.jpg'),
//   require('../temporaryTripImages/rajith.jpg'),
//   require('../temporaryTripImages/ashan.jpg'),
// ];

// export default function TripPlanner() {
//   const navigation = useNavigation();

//   const { setScreen } = useContext(ScreenContext);   // ← pull in setter

//   const handleChatPress = () => setScreen('chat');            

//   return (
//     <SafeAreaView style={styles.container}>
//       {/* Participants row */}
//       <View style={styles.participantsRow}>
//         {participantImages.map((imgSource, i) => (
//           <View key={i} style={styles.participant}>
//             <Image source={imgSource} style={styles.circleImage} />
//             <Text style={styles.participantLabel}>{`Person ${i + 1}`}</Text>
//           </View>
//         ))}
//         <TouchableOpacity style={styles.addParticipant}>
//           <Text style={styles.addIcon}>+</Text>
//         </TouchableOpacity>
//       </View>

//       {/* Description box */}
//       <View style={styles.descriptionBox}>
//         <Text style={styles.boxHeader}>Description</Text>
//         <Text style={styles.descriptionText} numberOfLines={3} ellipsizeMode="tail">
//           A relaxing trip to explore the highlands and tea estates of Sri Lanka, with scenic hikes and cultural stops.
//         </Text>
//       </View>

//       {/* Destination & Starting Point fields */}
//       <View style={styles.fieldRow}>
//         <View style={[styles.field, styles.fieldLeft]}>
//           <Image
//             source={require('../detailedTrip/mapIcon.png')}
//             style={styles.fieldIcon}
//           />
//           <View>
//             <Text style={styles.fieldLabel}>Destination</Text>
//             <Text style={styles.fieldValue}>Bandarawela</Text>
//           </View>
//         </View>
//         <View style={[styles.field, styles.fieldRight]}>
//           <Image
//             source={require('../detailedTrip/mapIcon.png')}
//             style={styles.fieldIcon}
//           />
//           <View>
//             <Text style={styles.fieldLabel}>Starting Point</Text>
//             <Text style={styles.fieldValue}>Colombo</Text>
//           </View>
//         </View>
//       </View>

//       {/* Date fields */}
//       <View style={styles.dateRow}>
//         {['Starting Date', 'Ending Date'].map((label, idx) => (
//           <View key={idx} style={styles.dateField}>
//             <Text style={styles.dateLabel}>{label}</Text>
//             <View style={styles.datePlaceholders}>
//               {['DD', 'MM', 'YYYY'].map((p, j) => (
//                 <Text key={j} style={styles.datePlaceholder}>{p}</Text>
//               ))}
//             </View>
//           </View>
//         ))}
//       </View>

//       {/* Itinerary section */}
//       <View style={styles.itinerarySection}>
//         <Text style={styles.itineraryLabel}>Itinerary</Text>
//         <Image
//           source={require('../detailedTrip/google_map.png')}
//           style={styles.mapImage}
//         />
//         <Text style={styles.travelTime}>22 minutes travel time</Text>
//       </View>

//       {/* Bottom icons including group chat */}
//       <View style={styles.bottomIcons}>
//         <TouchableOpacity
//           style={styles.groupChatButton}
//          //onPress={() => navigation.navigate('TripChat')}
//           onPress={handleChatPress}
//         >
//           <Image
//             source={require('../detailedTrip/ChatCircleText.png')}
//             style={styles.groupChatIcon}
//           />
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.iconButton}>
//           <Image
//             source={require('../detailedTrip/DownloadSimple.png')}
//             style={styles.bottomIcon}
//           />
//         </TouchableOpacity>
        
        
//       </View>
//     </SafeAreaView>
//   );
// }

// TripPlanner.js
import React, { useContext } from 'react';
import { Image, SafeAreaView, Text, TouchableOpacity, View } from 'react-native';
import { ScreenContext } from './App';
import styles from './styleSheets/TripPlannerStyles';

// Preload participant images statically for React Native
const participantImages = [
  require('../temporaryUserImages/A.png'),
  require('../temporaryTripImages/mihiri.jpg'),
  require('../temporaryTripImages/rajith.jpg'),
  require('../temporaryTripImages/ashan.jpg'),
];

export default function TripPlanner() {
  const { setScreen, setTripIDForChat } = useContext(ScreenContext);

  const handleChatPress = () => {
    // just hand off the tripID—TripChat will turn that into a chat_id
    setTripIDForChat('160720250014');
    setScreen('chat');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Participants row */}
      <View style={styles.participantsRow}>
        {participantImages.map((imgSource, i) => (
          <View key={i} style={styles.participant}>
            <Image source={imgSource} style={styles.circleImage} />
            <Text style={styles.participantLabel}>{`Person ${i + 1}`}</Text>
          </View>
        ))}
        <TouchableOpacity style={styles.addParticipant}>
          <Text style={styles.addIcon}>+</Text>
        </TouchableOpacity>
      </View>

      {/* Description box */}
      <View style={styles.descriptionBox}>
        <Text style={styles.boxHeader}>Description</Text>
        <Text style={styles.descriptionText} numberOfLines={3} ellipsizeMode="tail">
          A relaxing trip to explore the highlands and tea estates of Sri Lanka, with scenic hikes and cultural stops.
        </Text>
      </View>

      {/* Destination & Starting Point */}
      <View style={styles.fieldRow}>
        <View style={[styles.field, styles.fieldLeft]}>
          <Image source={require('../detailedTrip/mapIcon.png')} style={styles.fieldIcon}/>
          <View>
            <Text style={styles.fieldLabel}>Destination</Text>
            <Text style={styles.fieldValue}>Bandarawela</Text>
          </View>
        </View>
        <View style={[styles.field, styles.fieldRight]}>
          <Image source={require('../detailedTrip/mapIcon.png')} style={styles.fieldIcon}/>
          <View>
            <Text style={styles.fieldLabel}>Starting Point</Text>
            <Text style={styles.fieldValue}>Colombo</Text>
          </View>
        </View>
      </View>

      {/* Date fields */}
      <View style={styles.dateRow}>
        {['Starting Date','Ending Date'].map((label, idx) => (
          <View key={idx} style={styles.dateField}>
            <Text style={styles.dateLabel}>{label}</Text>
            <View style={styles.datePlaceholders}>
              {['DD','MM','YYYY'].map((p,j) => (
                <Text key={j} style={styles.datePlaceholder}>{p}</Text>
              ))}
            </View>
          </View>
        ))}
      </View>

      {/* Itinerary */}
      <View style={styles.itinerarySection}>
        <Text style={styles.itineraryLabel}>Itinerary</Text>
        <Image source={require('../detailedTrip/google_map.png')} style={styles.mapImage}/>
        <Text style={styles.travelTime}>22 minutes travel time</Text>
      </View>

      {/* Bottom icons */}
      <View style={styles.bottomIcons}>
        <TouchableOpacity style={styles.groupChatButton} onPress={handleChatPress}>
          <Image source={require('../detailedTrip/ChatCircleText.png')} style={styles.groupChatIcon}/>
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton}>
          <Image source={require('../detailedTrip/DownloadSimple.png')} style={styles.bottomIcon}/>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
