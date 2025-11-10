import { Ionicons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Modal,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSelector } from 'react-redux';
import { selectBackendBaseUrl } from '../../redux/backendAddressSlice';
import { ScreenContext } from './App';
import styles from './styleSheets/EditTripStyles';
import { useTheme } from './useTheme'; // ✅ added

const CITIES_SL = [
  'Colombo', 'Gampaha', 'Kalutara', 'Kandy', 'Matale', 'Nuwara Eliya', 'Galle', 'Matara', 'Hambantota',
  'Jaffna', 'Kilinochchi', 'Mannar', 'Vavuniya', 'Mullaitivu', 'Batticaloa', 'Ampara', 'Trincomalee',
  'Kurunegala', 'Puttalam', 'Anuradhapura', 'Polonnaruwa', 'Badulla', 'Monaragala', 'Ratnapura', 'Kegalle',
];

const monthNames = [
  { label: 'Jan', value: 1 }, { label: 'Feb', value: 2 }, { label: 'Mar', value: 3 },
  { label: 'Apr', value: 4 }, { label: 'May', value: 5 }, { label: 'Jun', value: 6 },
  { label: 'Jul', value: 7 }, { label: 'Aug', value: 8 }, { label: 'Sep', value: 9 },
  { label: 'Oct', value: 10 }, { label: 'Nov', value: 11 }, { label: 'Dec', value: 12 },
];

const pad2 = (n) => String(n).padStart(2, '0');
const toISODate = (y, m, d) => `${y}-${pad2(m)}-${pad2(d)}`;
const getDaysInMonth = (year, month1to12) => new Date(year, month1to12, 0).getDate();

async function fetchJSON(url, options = {}, timeoutMs = 20000) {
  const controller = new AbortController();
  const t = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    const text = await res.text();
    const data = text ? JSON.parse(text) : null;
    if (!res.ok) throw new Error(data?.error || `HTTP ${res.status}`);
    return data;
  } finally {
    clearTimeout(t);
  }
}

function toImageFilenames(raw) {
  const arr = Array.isArray(raw)
    ? raw
    : (typeof raw === 'string' && raw.trim()
      ? (() => { try { return JSON.parse(raw); } catch { return []; } })()
      : []);
  return arr
    .map((x) => (typeof x === 'string' ? x : (x?.filename || x?.name || '')))
    .filter(Boolean);
}

const MAX_IMAGES = 3;

export default function EditTrip() {
  const { setScreen } = useContext(ScreenContext);
  const { theme } = useTheme(); // ✅ theme
  const tripId = useSelector((state) => state.selectedTrip.tripId);
  const backendBaseUrl = useSelector(selectBackendBaseUrl);
  const API_BASE_URL = Platform.OS === 'web' ? 'http://localhost:3000' : backendBaseUrl;

  const webInputRef = useRef(null);

  const [bootLoading, setBootLoading] = useState(true);
  const [tripName, setTripName] = useState('');
  const [tripDescription, setTripDescription] = useState('');
  const [destinationName, setDestinationName] = useState('');
  const [destinationCity, setDestinationCity] = useState('');
  const [startLocation, setStartLocation] = useState('');
  const [destination, setDestination] = useState('');
  const [stops, setStops] = useState(['']);
  const [routeError, setRouteError] = useState('');

  const [images, setImages] = useState([]);
  const [imgUploading, setImgUploading] = useState(false);
  const [deleting, setDeleting] = useState({});
  const [previewUri, setPreviewUri] = useState(null);

  const today = new Date();
  const currentYear = today.getFullYear();
  const years = Array.from({ length: 11 }, (_, i) => currentYear + i);

  const [startYear, setStartYear] = useState(currentYear);
  const [startMonth, setStartMonth] = useState(today.getMonth() + 1);
  const [startDay, setStartDay] = useState(today.getDate());
  const [endYear, setEndYear] = useState(currentYear);
  const [endMonth, setEndMonth] = useState(today.getMonth() + 1);
  const [endDay, setEndDay] = useState(today.getDate());

  const [questions, setQuestions] = useState([]);
  const [selectedMulti, setSelectedMulti] = useState({});
  const [msVisible, setMsVisible] = useState(false);
  const [activeQuestion, setActiveQuestion] = useState(null);
  const [tempSelection, setTempSelection] = useState([]);

  const openMultiSelect = (q) => {
    const opts = typeof q.question_options === 'string'
      ? JSON.parse(q.question_options)
      : q.question_options || [];
    const current = selectedMulti[q.question_id] || [];
    setActiveQuestion({ ...q, _options: opts });
    setTempSelection(current);
    setMsVisible(true);
  };

  const toggleTemp = (val) =>
    setTempSelection((prev) =>
      prev.includes(val) ? prev.filter((v) => v !== val) : [...prev, val]
    );

  const saveMultiSelect = () => {
    if (!activeQuestion) return;
    setSelectedMulti((prev) => ({
      ...prev,
      [activeQuestion.question_id]: tempSelection,
    }));
    setMsVisible(false);
  };

  const clearMultiSelect = () => setTempSelection([]);
  const cancelMultiSelect = () => setMsVisible(false);

  const validateRoute = (start, stopsArr, destination) => {
    const clean = (s) => s?.trim().toLowerCase() || '';
    const startClean = clean(start);
    const stopList = stopsArr.map(clean);
    const destClean = clean(destination);

    for (let i = 1; i < stopList.length; i++) {
      if (stopList[i] && stopList[i] === stopList[i - 1]) {
        return `Stop #${i} and Stop #${i + 1} cannot be the same.`;
      }
    }

    if (stopList.length > 0 && startClean && stopList[0] === startClean) {
      return 'Start location and first stop cannot be the same.';
    }
    if (stopList.length > 0 && destClean && stopList[0] === destClean) {
      return 'First stop and destination cannot be the same.';
    }
    if (stopList.length > 0 && destClean && stopList[stopList.length - 1] === destClean) {
      return 'Last stop and destination cannot be the same.';
    }
    if (stopList.length === 0 && startClean && destClean && startClean === destClean) {
      return 'Start location and destination cannot be the same.';
    }
    return '';
  };

  const handleStartLocationChange = (text) => {
    setStartLocation(text);
    setRouteError(validateRoute(text, stops, destination));
  };
  const handleDestinationChange = (text) => {
    setDestination(text);
    setRouteError(validateRoute(startLocation, stops, text));
  };
  const updateStop = (text, idx) => {
    const newStops = [...stops];
    newStops[idx] = text;
    setStops(newStops);
    setRouteError(validateRoute(startLocation, newStops, destination));
  };

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const data = await fetchJSON(`${API_BASE_URL}/trips/${tripId}`);
        if (!mounted) return;
        setTripName(data.trip_name || '');
        setTripDescription(data.trip_description || '');
        setDestinationName(data.trip_destination_name || '');
        setDestinationCity(data.destination_city || '');
        const itinerary =
          typeof data.trip_itenerary === 'string'
            ? JSON.parse(data.trip_itenerary)
            : data.trip_itenerary || {};
        setStartLocation(itinerary.start || '');
        setDestination(itinerary.destination || '');
        const stopsArr =
          typeof data.stops === 'string' ? JSON.parse(data.stops) : data.stops || [];
        setStops(stopsArr.length ? stopsArr : ['']);
        const sDate = data.starting_date ? new Date(data.starting_date) : today;
        setStartYear(sDate.getFullYear());
        setStartMonth(sDate.getMonth() + 1);
        setStartDay(sDate.getDate());
        const eDate = data.ending_date ? new Date(data.ending_date) : today;
        setEndYear(eDate.getFullYear());
        setEndMonth(eDate.getMonth() + 1);
        setEndDay(eDate.getDate());
        const q = await fetchJSON(`${API_BASE_URL}/quiz/questions`);
        const qs = Array.isArray(q?.questions) ? q.questions.slice(0, 3) : [];
        setQuestions(qs);
        const byQuestion = {};
        for (const qq of qs) {
          const opts =
            typeof qq.question_options === 'string'
              ? JSON.parse(qq.question_options)
              : qq.question_options || [];
          byQuestion[qq.question_id] = opts.filter((opt) =>
            (Array.isArray(data.trip_type)
              ? data.trip_type
              : JSON.parse(data.trip_type || '[]')
            ).includes(opt)
          );
        }
        setSelectedMulti(byQuestion);
        setImages(toImageFilenames(data.images));
      } catch {
        Alert.alert('Error', 'Failed to load trip data');
      } finally {
        if (mounted) setBootLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [tripId]);

  if (bootLoading) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
        <ActivityIndicator color={theme.accent} size="large" />
      </SafeAreaView>
    );
  }

  const IOSPickerCell = ({ value, onChange, items }) => {
    const [open, setOpen] = useState(false);
    const [temp, setTemp] = useState(value);

    const currentLabel =
      items.find(it => it.value === value)?.label ?? String(value);

    return (
      <>
        <TouchableOpacity
          onPress={() => { setTemp(value); setOpen(true); }}
          activeOpacity={0.8}
          style={[styles.input, { justifyContent: 'center', paddingVertical: 12 }]}
        >
          <Text style={{ fontSize: 16, color: '#111' }}>
            {currentLabel || 'Select a city...'}
          </Text>
        </TouchableOpacity>

        <Modal
          visible={open}
          transparent
          animationType="slide"
          onRequestClose={() => setOpen(false)}
        >
          <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.25)' }}>
            <View style={{
              backgroundColor: '#fff',
              borderTopLeftRadius: 16,
              borderTopRightRadius: 16,
              paddingTop: 10,
              paddingBottom: 12,
              overflow: 'visible'
            }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 12, marginBottom: 6 }}>
                <TouchableOpacity onPress={() => setOpen(false)}>
                  <Text style={{ color: '#EF4444', fontWeight: '600' }}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => { onChange(temp); setOpen(false); }}>
                  <Text style={{ color: '#111', fontWeight: '800' }}>Done</Text>
                </TouchableOpacity>
              </View>

              <View style={{ height: 216, justifyContent: 'center' }}>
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
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar
        barStyle={theme.isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.background}
      />
      <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <TouchableOpacity onPress={() => setScreen('detailedTrip')} style={styles.backIcon}>
          <Ionicons name="arrow-back" size={24} color={theme.accent} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Edit Trip</Text>
      </View>

      <ScrollView contentContainerStyle={[styles.content, { backgroundColor: theme.background }]}>
        {/* Trip name */}
        <Text style={[styles.label, { color: theme.text }]}>Trip Name</Text>
        <TextInput
          style={[styles.input, { color: theme.text, backgroundColor: theme.inputBg, borderColor: theme.border }]}
          placeholder="Enter trip name"
          placeholderTextColor={theme.subText}
          value={tripName}
          onChangeText={setTripName}
        />

        {/* Preferences */}
        <Text style={[styles.label, { color: theme.text }]}>Preferences</Text>
        {questions.map((q) => (
          <View key={q.question_id} style={{ marginBottom: 10 }}>
            <Text style={[styles.subLabel, { color: theme.text }]}>{q.question}</Text>
            <TouchableOpacity
              onPress={() => openMultiSelect(q)}
              activeOpacity={0.8}
              style={[styles.dropdownContainer, { backgroundColor: theme.card, borderColor: theme.border }]}
            >
              <Text numberOfLines={1} style={{ flex: 1, color: theme.text }}>
                {(selectedMulti[q.question_id] || []).length
                  ? (() => {
                    const sel = selectedMulti[q.question_id];
                    return sel.length <= 3 ? sel.join(', ') : `${sel.slice(0, 3).join(', ')} (+${sel.length - 3})`;
                  })()
                  : 'Select…'}
              </Text>
              <Ionicons name="chevron-down" size={18} color={theme.subText} />
            </TouchableOpacity>
          </View>
        ))}

        {/* Start Location */}
        <Text style={[styles.label, { color: theme.text }]}>Start Location</Text>
        <TextInput
          style={[styles.input, { color: theme.text, backgroundColor: theme.inputBg, borderColor: theme.border }]}
          placeholder="Enter starting point"
          placeholderTextColor={theme.subText}
          value={startLocation}
          onChangeText={handleStartLocationChange}
        />

        {/* Stops */}
        <Text style={[styles.label, { color: theme.text }]}>Stops</Text>
        {stops.map((s, i) => (
          <View key={i} style={styles.row}>
            <TextInput
              style={[
                styles.input,
                { flex: 1, color: theme.text, backgroundColor: theme.inputBg, borderColor: theme.border },
              ]}
              placeholder={`Stop #${i + 1}`}
              placeholderTextColor={theme.subText}
              value={s}
              onChangeText={(t) => updateStop(t, i)}
            />
            <TouchableOpacity
              onPress={() => {
                const updatedStops = stops.filter((_, idx) => idx !== i);
                setStops(updatedStops);
                setRouteError(validateRoute(startLocation, updatedStops, destination));
              }}
              style={styles.iconButton}
            >
              <Ionicons name="trash-outline" size={20} color="#EF4444" />
            </TouchableOpacity>
          </View>
        ))}

        {/* Add Stop */}
        <TouchableOpacity
          style={[styles.addButton, { backgroundColor: theme.accent }]}
          onPress={() => {
            if (stops.length >= 10) return Alert.alert('Limit', 'You can add up to 10 stops.');
            const updatedStops = [...stops, ''];
            setStops(updatedStops);
            setRouteError(validateRoute(startLocation, updatedStops, destination));
          }}
        >
          <Text style={[styles.addButtonText, { color: theme.onPrimary }]}>+ Add Stop</Text>
        </TouchableOpacity>

        {routeError ? (
          <Text style={{ color: '#EF4444', fontSize: 14, marginTop: 6, marginLeft: 4 }}>
            ⚠️ {routeError}
          </Text>
        ) : null}

        {/* Destination */}
        <Text style={[styles.label, { color: theme.text }]}>Destination</Text>
        <TextInput
          style={[styles.input, { color: theme.text, backgroundColor: theme.inputBg, borderColor: theme.border }]}
          placeholder="Enter destination"
          placeholderTextColor={theme.subText}
          value={destination}
          onChangeText={handleDestinationChange}
        />

        {/* City */}
        <Text style={[styles.label, { color: theme.text }]}>Trip Destination City</Text>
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
          <View style={[styles.input, { padding: 0, backgroundColor: theme.inputBg, borderColor: theme.border }]}>
            <Picker
              selectedValue={destinationCity}
              onValueChange={setDestinationCity}
            >
              <Picker.Item label="Select a city..." value="" />
              {CITIES_SL.map(c => (
                <Picker.Item key={c} label={c} value={c} />
              ))}
            </Picker>
          </View>
        )}

        {/* Description */}
        <Text style={[styles.label, { color: theme.text }]}>Description</Text>
        <TextInput
          style={[
            styles.input,
            styles.multiline,
            { color: theme.text, backgroundColor: theme.inputBg, borderColor: theme.border },
          ]}
          placeholder="Describe your trip"
          placeholderTextColor={theme.subText}
          multiline
          value={tripDescription}
          onChangeText={setTripDescription}
        />

        {/* Save */}
        <TouchableOpacity style={[styles.saveButton, { backgroundColor: theme.accent }]} onPress={() => setScreen('detailedTrip')}>
          <Text style={[styles.saveText, { color: theme.onPrimary }]}>Save Changes</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
