import { StyleSheet } from 'react-native';
//import { Platform, StatusBar } from 'react-native';

/* TripPlannerStyles.js */

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 20,
  },
  participantsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  participant: {
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 8,
    borderRadius: 50,
    elevation: 3,
  },
  circleImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  participantLabel: {
    marginTop: 6,
    fontSize: 12,
    fontWeight: '500',
    color: '#333',
  },
  addParticipant: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#E0E0E0',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },
  addIcon: {
    fontSize: 28,
    fontWeight: '600',
    color: '#777',
  },
  descriptionBox: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 10,
    marginBottom: 20,
    elevation: 2,
  },
  boxHeader: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    color: '#222',
  },
  descriptionText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#555',
  },
  fieldRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  field: {
    flex: 0.48,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 12,
    borderRadius: 8,
    elevation: 2,
  },
  fieldLeft: {
    marginRight: 8,
  },
  fieldRight: {
    marginLeft: 8,
  },
  fieldIcon: {
    width: 22,
    height: 22,
    marginRight: 8,
    tintColor: '#007AFF',
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#007AFF',
  },
  fieldValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  dateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  dateField: {
    flex: 0.48,
  },
  dateLabel: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 6,
    color: '#007AFF',
  },
  datePlaceholders: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#FFF',
    padding: 12,
    borderRadius: 8,
    elevation: 2,
  },
  datePlaceholder: {
    fontSize: 14,
    color: '#AAA',
  },
  itinerarySection: {
    marginBottom: 20,
    backgroundColor: '#FFF',
    borderRadius: 10,
    overflow: 'hidden',
    elevation: 2,
  },
  itineraryLabel: {
    fontSize: 18,
    fontWeight: '600',
    marginVertical: 12,
    marginLeft: 16,
    color: '#222',
  },
  mapImage: {
    width: '100%',
    height: 160,
  },
  travelTime: {
    fontSize: 14,
    fontWeight: '500',
    padding: 12,
    color: '#555',
  },
  bottomIcons: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginTop: 20,
  },
  groupChatButton: {
    marginRight: 16,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#FFF',
    elevation: 2,
  },
  groupChatIcon: {
    width: 28,
    height: 28,
    tintColor: '#007AFF',
  },
  iconButton: {
    backgroundColor: '#FFF',
    padding: 12,
    borderRadius: 8,
    elevation: 2,
    marginRight: 16,
  },
  bottomIcon: {
    width: 28,
    height: 28,
    tintColor: '#007AFF',
  },
});
