// /app/components/NewTrip.jsx
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Picker } from '@react-native-picker/picker';
import * as ImagePicker from 'expo-image-picker';
import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  Alert,
  Image,
  Modal,
  Platform,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSelector } from 'react-redux';
import { selectBackendBaseUrl } from '../../redux/backendAddressSlice';
import { ScreenContext } from './App';
import styles from './styleSheets/NewTripStyles';
import { useTheme } from './useTheme';

// ---------------- Constants ----------------
const CITIES_SL = [
  'Colombo', 'Gampaha', 'Kalutara', 'Kandy', 'Matale', 'Nuwara Eliya',
  'Galle', 'Matara', 'Hambantota', 'Jaffna', 'Kilinochchi', 'Mannar',
  'Vavuniya', 'Mullaitivu', 'Batticaloa', 'Ampara', 'Trincomalee',
  'Kurunegala', 'Puttalam', 'Anuradhapura', 'Polonnaruwa', 'Badulla',
  'Monaragala', 'Ratnapura', 'Kegalle',
];

const monthNames = [
  { label: 'Jan', value: 1 }, { label: 'Feb', value: 2 }, { label: 'Mar', value: 3 },
  { label: 'Apr', value: 4 }, { label: 'May', value: 5 }, { label: 'Jun', value: 6 },
  { label: 'Jul', value: 7 }, { label: 'Aug', value: 8 }, { label: 'Sep', value: 9 },
  { label: 'Oct', value: 10 }, { label: 'Nov', value: 11 }, { label: 'Dec', value: 12 },
];

const pad2 = n => String(n).padStart(2, '0');
const toISODate = (y, m, d) => `${y}-${pad2(m)}-${pad2(d)}`;
const getDaysInMonth = (y, m) => new Date(y, m, 0).getDate();

// ---------------- Component ----------------
export default function NewTrip() {
  const { setScreen } = useContext(ScreenContext);
  const theme = useTheme();
  const webInputRef = useRef(null);

  // ----- State -----
  const [token, setToken] = useState(null);
  const [userId, setUserId] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [selectedMulti, setSelectedMulti] = useState({});
  const [tripName, setTripName] = useState('');
  const [startLocation, setStartLocation] = useState('');
  const [stops, setStops] = useState(['']);
  const [destination, setDestination] = useState('');
  const [description, setDescription] = useState('');
  const [wordCount, setWordCount] = useState(0);
  const [images, setImages] = useState([]);
  const [destinationCity, setDestinationCity] = useState('');
  const [routeError, setRouteError] = useState('');

  const backendBaseUrl = useSelector(selectBackendBaseUrl);
  const API = Platform.OS === 'web' ? 'http://localhost:3000' : backendBaseUrl;

  // ----- Date Handling -----
  const today = new Date();
  const currentYear = today.getFullYear();
  const years = Array.from({ length: 11 }, (_, i) => currentYear + i);

  const [startYear, setStartYear] = useState(currentYear);
  const [startMonth, setStartMonth] = useState(today.getMonth() + 1);
  const [startDay, setStartDay] = useState(today.getDate());
  const [endYear, setEndYear] = useState(currentYear);
  const [endMonth, setEndMonth] = useState(today.getMonth() + 1);
  const [endDay, setEndDay] = useState(today.getDate());

  useEffect(() => {
    if (startDay > getDaysInMonth(startYear, startMonth))
      setStartDay(getDaysInMonth(startYear, startMonth));
  }, [startYear, startMonth]);
  useEffect(() => {
    if (endDay > getDaysInMonth(endYear, endMonth))
      setEndDay(getDaysInMonth(endYear, endMonth));
  }, [endYear, endMonth]);

  // ----- Auth -----
  useEffect(() => {
    (async () => {
      const t = await AsyncStorage.getItem('sessionToken');
      if (!t) return;
      setToken(t);
      const res = await fetch(`${API}/auth/me`, { headers: { Authorization: `Bearer ${t}` } });
      if (res.ok) {
        const me = await res.json();
        setUserId(me.user_id);
      }
    })();
  }, []);

  // ----- Fetch Questions -----
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${API}/quiz/questions`);
        const data = await res.json();
        if (Array.isArray(data.questions)) setQuestions(data.questions.slice(0, 3));
      } catch (err) {
        console.error('quiz fetch', err);
      }
    })();
  }, []);

  // ----- Image Picker -----
  const onWebFileChange = e => {
    const f = e.target.files[0];
    if (!f) return;
    if (f.size > 25 * 1024 * 1024) return Alert.alert('Too large', 'Max 25 MB.');
    const uri = URL.createObjectURL(f);
    setImages(prev => [...prev, { uri, name: f.name, type: f.type, webFile: f }]);
  };
  const pickImage = async () => {
    if (images.length >= 3) return Alert.alert('Limit', 'Max 3 images.');
    if (Platform.OS === 'web') return webInputRef.current.click();
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') return Alert.alert('Permission denied', 'Need access.');
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });
    if (res.canceled) return;
    const a = res.assets[0];
    setImages(prev => [...prev, { uri: a.uri, name: a.uri.split('/').pop(), type: 'image/jpeg' }]);
  };

  // ----- Stops -----
  const addStop = () => {
    if (stops.length >= 10) return Alert.alert('Limit', 'Up to 10 stops only.');
    setStops([...stops, '']);
  };
  const updateStop = (t, i) => {
    const newStops = [...stops];
    newStops[i] = t;
    setStops(newStops);
    setRouteError(validateRoute(startLocation, newStops, destination));
  };

  // ----- Route Validation -----
  const validateRoute = (start, sArr, dest) => {
    const clean = v => v?.trim().toLowerCase() || '';
    const startC = clean(start);
    const stopsC = sArr.map(clean);
    const destC = clean(dest);
    if (stopsC.some((s, i) => i > 0 && s && s === stopsC[i - 1]))
      return 'Consecutive stops cannot be the same.';
    if (startC && stopsC[0] === startC) return 'Start and first stop identical.';
    if (destC && stopsC.includes(destC)) return 'Stop and destination identical.';
    if (stopsC.length === 0 && startC === destC) return 'Start and destination identical.';
    return '';
  };

  const handleStartLocationChange = t => {
    setStartLocation(t);
    setRouteError(validateRoute(t, stops, destination));
  };
  const handleDestinationChange = t => {
    setDestination(t);
    setRouteError(validateRoute(startLocation, stops, t));
  };

  // ----- Description -----
  const handleDescriptionChange = t => {
    const wc = t.trim().split(/\s+/).filter(Boolean).length;
    if (wc <= 2000) {
      setDescription(t);
      setWordCount(wc);
    }
  };

  // ----- Multi-select -----
  const [msVisible, setMsVisible] = useState(false);
  const [activeQuestion, setActiveQuestion] = useState(null);
  const [tempSelection, setTempSelection] = useState([]);
  const openMultiSelect = q => {
    const opts = typeof q.question_options === 'string'
      ? JSON.parse(q.question_options)
      : q.question_options || [];
    const current = selectedMulti[q.question_id] || [];
    setActiveQuestion({ ...q, _options: opts });
    setTempSelection(current);
    setMsVisible(true);
  };
  const toggleTemp = val => {
    setTempSelection(prev => prev.includes(val) ? prev.filter(v => v !== val) : [...prev, val]);
  };
  const saveMultiSelect = () => {
    if (!activeQuestion) return;
    setSelectedMulti(prev => ({ ...prev, [activeQuestion.question_id]: tempSelection }));
    setMsVisible(false);
  };
  const clearMultiSelect = () => setTempSelection([]);
  const cancelMultiSelect = () => setMsVisible(false);

  // ----- Post -----
  const handlePost = async () => {
    if (!userId) return Alert.alert('Please wait', 'Loading user info...');
    if (!tripName.trim()) return Alert.alert('Missing', 'Trip name required.');
    const startDate = toISODate(startYear, startMonth, startDay);
    const endDate = toISODate(endYear, endMonth, endDay);
    if (new Date(startDate) > new Date(endDate))
      return Alert.alert('Invalid', 'End date must be after start date.');

    const trip_type = Array.from(new Set(Object.values(selectedMulti).flat().filter(Boolean)));
    const body = {
      trip_admin_id: userId,
      trip_name: tripName,
      trip_type,
      trip_description: description,
      trip_destination_name: destination,
      starting_location: startLocation,
      stops,
      destination,
      destination_city: destinationCity,
      starting_date: startDate,
      ending_date: endDate,
    };

    const tripRes = await fetch(`${API}/trips`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(body),
    });
    const tripJson = await tripRes.json();
    if (!tripRes.ok) return Alert.alert('Error', tripJson.error || 'Failed.');
    const { trip_id } = tripJson;

    if (images.length) {
      const form = new FormData();
      images.forEach(img =>
        form.append('images', img.webFile || { uri: img.uri, name: img.name, type: img.type })
      );
      await fetch(`${API}/trips/${trip_id}/images`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: form,
      });
    }

    Alert.alert('Success', `Trip created: ${trip_id}`);
    setScreen('home');
  };

  const renderSelectedSummary = qid => {
    const sel = selectedMulti[qid] || [];
    if (!sel.length) return 'Select…';
    return sel.length <= 3 ? sel.join(', ') : `${sel.slice(0, 3).join(', ')} (+${sel.length - 3})`;
  };

  // ---------------- UI ----------------
  const iconWrapperStyle = theme.isDark
    ? { backgroundColor: '#fff', borderRadius: 50, padding: 5 }
    : {};

  const IOSPickerCell = ({ value, onChange, items }) => {
    const [open, setOpen] = useState(false);
    const [temp, setTemp] = useState(value);

    const currentLabel =
      items.find(it => it.value === value)?.label ?? String(value);

    return (
      <>
        {/* Compact cell that opens the modal */}
        <TouchableOpacity
          onPress={() => { setTemp(value); setOpen(true); }}
          activeOpacity={0.8}
          style={[styles.textInput, styles.compactInput, styles.datePickerCell, {
            justifyContent: 'center'
          }]}
        >
          <Text style={styles.pickerLabel}>{currentLabel}</Text>
        </TouchableOpacity>

        {/* iOS wheel modal */}
        <Modal
          visible={open}
          transparent
          animationType="slide"
          onRequestClose={() => setOpen(false)}
        >
          <View style={{
            flex: 1,
            justifyContent: 'flex-end',
            backgroundColor: 'rgba(0,0,0,0.25)'
          }}>
            <View style={{
              backgroundColor: '#fff',
              borderTopLeftRadius: 16,
              borderTopRightRadius: 16,
              paddingTop: 10,
              paddingBottom: 12
            }}>
              {/* controls */}
              <View style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                paddingHorizontal: 12,
                marginBottom: 6
              }}>
                <TouchableOpacity onPress={() => setOpen(false)}>
                  <Text style={{ color: '#EF4444', fontWeight: '600' }}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => { onChange(temp); setOpen(false); }}>
                  <Text style={{ color: '#111', fontWeight: '800' }}>Done</Text>
                </TouchableOpacity>
              </View>

              {/* the wheel needs height */}
              <View style={{ height: 216 }}>
                <Picker
                  selectedValue={temp}
                  onValueChange={setTemp}
                  style={{ width: '100%', backgroundColor: '#fff' }}
                  itemStyle={{ fontSize: 20 }}
                >
                  {items.map(it => (
                    <Picker.Item
                      key={String(it.value)}
                      label={String(it.label)}
                      value={it.value}
                      color="#111"
                    />
                  ))}
                </Picker>
              </View>
            </View>
          </View>
        </Modal>
      </>
    );
  };
  return (
    <>
      {Platform.OS === 'web' && (
        <input
          ref={webInputRef}
          type="file"
          accept="image/*"
          style={{ display: 'none' }}
          onChange={onWebFileChange}
        />
      )}

      <SafeAreaView
        style={[
          styles.container,
          { backgroundColor: theme.isDark ? '#000' : '#fff', flex: 1 },
        ]}
      >
        <ScrollView contentContainerStyle={[styles.form, { paddingBottom: 80 }]}>
          <TouchableOpacity style={styles.backButton} onPress={() => setScreen('home')}>
            <View style={iconWrapperStyle}>
              <Ionicons name="arrow-back" size={22} color="#000" />
            </View>
          </TouchableOpacity>

          <Text
            style={[
              styles.heading,
              { color: theme.isDark ? '#fff' : '#000', marginBottom: 12 },
            ]}
          >
            New Trip
          </Text>

          {/* Preferences */}
          {questions.map(q => (
            <View key={q.question_id} style={{ marginBottom: 16 }}>
              <Text
                style={{
                  color: theme.isDark ? '#fff' : '#000',
                  marginBottom: 6,
                  fontWeight: '600',
                }}
              >
                {q.question}
              </Text>

              <TouchableOpacity
                onPress={() => openMultiSelect(q)}
                activeOpacity={0.8}
                style={{
                  backgroundColor: theme.isDark ? '#111' : '#f9f9f9',
                  borderWidth: 1,
                  borderColor: theme.isDark ? '#fff' : '#ccc',
                  paddingVertical: 12,
                  paddingHorizontal: 14,
                  borderRadius: 10,
                }}
              >
                <Text style={{ color: theme.isDark ? '#fff' : '#000' }}>
                  {renderSelectedSummary(q.question_id)}
                </Text>
              </TouchableOpacity>
            </View>
          ))}

          {/* Trip Name */}
          <Text style={[styles.label, { color: theme.isDark ? '#fff' : '#000' }]}>
            Trip Name
          </Text>
          <TextInput
            style={[
              styles.textInput,
              {
                borderColor: theme.isDark ? '#fff' : '#ccc',
                color: theme.isDark ? '#fff' : '#000',
                backgroundColor: theme.isDark ? '#111' : '#fff',
              },
            ]}
            placeholder="My Awesome Trip"
            placeholderTextColor={theme.isDark ? '#888' : '#666'}
            value={tripName}
            onChangeText={setTripName}
          />

          {/* Dates */}
          {[
            { label: 'Start Date', year: startYear, setYear: setStartYear, month: startMonth, setMonth: setStartMonth, day: startDay, setDay: setStartDay, days: getDaysInMonth(startYear, startMonth) },
            { label: 'End Date', year: endYear, setYear: setEndYear, month: endMonth, setMonth: setEndMonth, day: endDay, setDay: setEndDay, days: getDaysInMonth(endYear, endMonth) },
          ].map((d, idx) => (
            <View key={idx} style={{ marginTop: 12 }}>
              <Text style={[styles.label, { color: theme.isDark ? '#fff' : '#000' }]}>
                {d.label}
              </Text>
              <View style={{ flexDirection: 'row' }}>
                {[d.year, d.month, d.day].map((val, i) => {
                  // build items for current cell
                  const items =
                    i === 0
                      ? years.map(y => ({ label: `${y}`, value: y }))
                      : i === 1
                        ? monthNames
                        : Array.from({ length: d.days }, (_, n) => ({ label: `${n + 1}`, value: n + 1 }));

                  const onChange = [d.setYear, d.setMonth, d.setDay][i];

                  return (
                    <View key={i} style={{ flex: 1, marginRight: i < 2 ? 8 : 0 }}>
                      {Platform.OS === 'ios' ? (
                        <IOSPickerCell value={val} onChange={onChange} items={items} />
                      ) : (
                        <View
                          style={[
                            styles.textInput,
                            styles.compactInput,
                            styles.datePickerCell,
                            {
                              borderColor: theme.isDark ? '#fff' : '#ccc',
                              backgroundColor: theme.isDark ? '#111' : '#fff',
                            },
                          ]}
                        >
                          <Picker
                            selectedValue={val}
                            onValueChange={onChange}
                            dropdownIconColor={theme.isDark ? '#fff' : '#000'}
                            style={styles.picker}
                            itemStyle={styles.pickerItem}
                          >
                            {items.map(it => (
                              <Picker.Item
                                key={String(it.value)}
                                label={String(it.label)}
                                value={it.value}
                              />
                            ))}
                          </Picker>
                        </View>
                      )}
                    </View>
                  );
                })}
              </View>
            </View>
          ))}

          {/* Start Location */}
          <Text style={[styles.label, { color: theme.isDark ? '#fff' : '#000', marginTop: 12 }]}>
            Start Location
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <TextInput
              style={[
                styles.textInput,
                {
                  flex: 1,
                  borderColor: theme.isDark ? '#fff' : '#ccc',
                  color: theme.isDark ? '#fff' : '#000',
                  backgroundColor: theme.isDark ? '#111' : '#fff',
                },
              ]}
              placeholder="Enter starting point"
              placeholderTextColor={theme.isDark ? '#888' : '#666'}
              value={startLocation}
              onChangeText={handleStartLocationChange}
            />
            <View style={[iconWrapperStyle, { marginLeft: 8 }]}>
              <Text>📍</Text>
            </View>
          </View>

          {/* Stops */}
          <Text style={[styles.label, { color: theme.isDark ? '#fff' : '#000', marginTop: 14 }]}>
            Stops
          </Text>
          {stops.map((s, i) => (
            <View key={i} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
              <TextInput
                style={[
                  styles.textInput,
                  {
                    flex: 1,
                    borderColor: theme.isDark ? '#fff' : '#ccc',
                    color: theme.isDark ? '#fff' : '#000',
                    backgroundColor: theme.isDark ? '#111' : '#fff',
                  },
                ]}
                placeholder={`Stop #${i + 1}`}
                placeholderTextColor={theme.isDark ? '#888' : '#666'}
                value={s}
                onChangeText={t => updateStop(t, i)}
              />
              <TouchableOpacity
                onPress={() => {
                  const updated = stops.filter((_, idx) => idx !== i);
                  setStops(updated);
                  setRouteError(validateRoute(startLocation, updated, destination));
                }}
                style={{ marginLeft: 8 }}
              >
                <Ionicons name="trash-outline" size={20} color="#EF4444" />
              </TouchableOpacity>
            </View>
          ))}
          <TouchableOpacity onPress={addStop} style={{ marginBottom: 8 }}>
            <Text style={{ color: theme.isDark ? '#fff' : '#000' }}>+ Add Stop</Text>
          </TouchableOpacity>
          {routeError ? (
            <Text style={{ color: '#EF4444', marginBottom: 8 }}>{routeError}</Text>
          ) : null}

          {/* Destination */}
          <Text style={[styles.label, { color: theme.isDark ? '#fff' : '#000', marginTop: 14 }]}>
            Destination
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <TextInput
              style={[
                styles.textInput,
                {
                  flex: 1,
                  borderColor: theme.isDark ? '#fff' : '#ccc',
                  color: theme.isDark ? '#fff' : '#000',
                  backgroundColor: theme.isDark ? '#111' : '#fff',
                },
              ]}
              placeholder="Enter destination"
              placeholderTextColor={theme.isDark ? '#888' : '#666'}
              value={destination}
              onChangeText={handleDestinationChange}
            />
            <View style={[iconWrapperStyle, { marginLeft: 8 }]}>
              <Text>📍</Text>
            </View>
          </View>

          {/* City */}
          <Text style={[styles.label, { color: theme.isDark ? '#fff' : '#000', marginTop: 14 }]}>
            Destination City
          </Text>

          {Platform.OS === 'ios' ? (
            <IOSPickerCell
              value={destinationCity}
              onChange={setDestinationCity}
              items={[
                { label: 'Select a city...', value: '' },
                ...CITIES_SL.map(c => ({ label: c, value: c })),
              ]}
            />
          ) : (
            <View
              style={[
                styles.textInput,
                styles.dropdownCompact,
                {
                  padding: 0,
                  borderColor: theme.isDark ? '#fff' : '#ccc',
                  backgroundColor: theme.isDark ? '#111' : '#fff',
                },
              ]}
            >
              <Picker
                selectedValue={destinationCity}
                onValueChange={setDestinationCity}
                dropdownIconColor={theme.isDark ? '#fff' : '#000'}
                style={styles.picker}
                itemStyle={styles.pickerItem}
              >
                <Picker.Item label="Select a city..." value="" />
                {CITIES_SL.map(city => (
                  <Picker.Item key={city} label={city} value={city} />
                ))}
              </Picker>
            </View>
          )}

          {/* Description */}
          <Text style={[styles.label, { color: theme.isDark ? '#fff' : '#000', marginTop: 14 }]}>
            Description
          </Text>
          <TextInput
            style={[
              styles.textInput,
              styles.descriptionCompact,
              {
                borderColor: theme.isDark ? '#fff' : '#ccc',
                color: theme.isDark ? '#fff' : '#000',
                backgroundColor: theme.isDark ? '#111' : '#fff',
                textAlignVertical: 'top',
              },
            ]}
            placeholder="Describe your trip..."
            placeholderTextColor={theme.isDark ? '#888' : '#666'}
            multiline
            value={description}
            onChangeText={handleDescriptionChange}
          />
          <Text
            style={{
              color: theme.isDark ? '#ccc' : '#555',
              fontSize: 12,
              textAlign: 'right',
              marginBottom: 12,
            }}
          >
            {2000 - wordCount} words remaining
          </Text>

          {/* Images */}
          <Text style={[styles.label, { color: theme.isDark ? '#fff' : '#000' }]}>
            Photos (up to 3)
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginVertical: 8 }}>
            {images.map((img, i) => (
              <Image
                key={i}
                source={{ uri: img.uri }}
                style={{ width: 80, height: 80, borderRadius: 8, marginRight: 8, marginBottom: 8 }}
              />
            ))}
            {images.length < 3 && (
              <TouchableOpacity
                onPress={pickImage}
                style={{
                  width: 80,
                  height: 80,
                  borderWidth: 1,
                  borderColor: theme.isDark ? '#fff' : '#ccc',
                  borderRadius: 8,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Text style={{ color: theme.isDark ? '#fff' : '#000' }}>+ Photo</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Post */}
          <TouchableOpacity
            onPress={handlePost}
            style={{
              backgroundColor: theme.isDark ? '#fff' : '#000',
              paddingVertical: 14,
              borderRadius: 10,
              alignItems: 'center',
              marginTop: 16,
            }}
          >
            <Text style={{ color: theme.isDark ? '#000' : '#fff', fontWeight: '700' }}>Post</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView >

      {/* Modal (Dark Mode too) */}
      < Modal visible={msVisible} transparent animationType="slide" onRequestClose={cancelMultiSelect} >
        <View
          style={{
            flex: 1,
            backgroundColor: theme.isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.25)',
            justifyContent: 'flex-end',
          }}
        >
          <View
            style={{
              backgroundColor: theme.isDark ? '#000' : '#fff',
              borderTopLeftRadius: 16,
              borderTopRightRadius: 16,
              paddingHorizontal: 16,
              paddingTop: 14,
              paddingBottom: 10,
              maxHeight: '70%',
              borderWidth: theme.isDark ? 1 : 0,
              borderColor: theme.isDark ? '#fff' : '#000',
            }}
          >
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginBottom: 10,
                justifyContent: 'space-between',
              }}
            >
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: '700',
                  flex: 1,
                  color: theme.isDark ? '#fff' : '#000',
                }}
              >
                {activeQuestion?.question || 'Select options'}
              </Text>
              <TouchableOpacity onPress={clearMultiSelect} style={{ padding: 6 }}>
                <Text style={{ color: '#EF4444', fontWeight: '600' }}>Clear</Text>
              </TouchableOpacity>
            </View>

            <ScrollView>
              {(activeQuestion?._options || []).map(opt => {
                const checked = tempSelection.includes(opt);
                return (
                  <TouchableOpacity
                    key={opt}
                    onPress={() => toggleTemp(opt)}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      paddingVertical: 12,
                    }}
                  >
                    <Ionicons
                      name={checked ? 'checkbox-outline' : 'square-outline'}
                      size={22}
                      color={theme.isDark ? (checked ? '#fff' : '#aaa') : (checked ? '#111' : '#999')}
                      style={{ marginRight: 10 }}
                    />
                    <Text
                      style={{
                        fontSize: 16,
                        color: theme.isDark ? '#fff' : '#111',
                      }}
                    >
                      {opt}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 }}>
              <TouchableOpacity
                onPress={cancelMultiSelect}
                style={{
                  flex: 1,
                  borderWidth: 1,
                  borderColor: theme.isDark ? '#fff' : '#D1D5DB',
                  paddingVertical: 12,
                  borderRadius: 12,
                  marginRight: 8,
                  alignItems: 'center',
                }}
              >
                <Text style={{ color: theme.isDark ? '#fff' : '#111', fontWeight: '700' }}>
                  Cancel
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={saveMultiSelect}
                style={{
                  flex: 1,
                  backgroundColor: theme.isDark ? '#fff' : '#111',
                  paddingVertical: 12,
                  borderRadius: 12,
                  marginLeft: 8,
                  alignItems: 'center',
                }}
              >
                <Text style={{ color: theme.isDark ? '#000' : '#fff', fontWeight: '800' }}>
                  Done
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal >
    </>
  );
}
