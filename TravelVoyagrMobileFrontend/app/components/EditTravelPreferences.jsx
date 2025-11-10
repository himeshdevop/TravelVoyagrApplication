// /app/components/EditTravelPreferences.jsx
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useContext, useEffect, useState } from 'react';
import {
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  View
} from 'react-native';
import { useSelector } from 'react-redux';
import { selectBackendBaseUrl } from '../../redux/backendAddressSlice';
import { ScreenContext } from './App';
import styles from './styleSheets/EditTravelPreferencesStyles';
import { useTheme } from './useTheme';

export default function EditTravelPreferences() {
  const { setScreen } = useContext(ScreenContext);
  const { theme, isDarkTheme } = useTheme();
  const backendBaseUrl = useSelector(selectBackendBaseUrl);
  const API = Platform.OS === 'web' ? 'http://localhost:3000' : backendBaseUrl;

  const [token, setToken] = useState(null);
  const [userId, setUserId] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [current, setCurrent] = useState(0);

  // white circular background for icons
  const whiteCircle = {
    backgroundColor: '#fff',
    borderRadius: 50,
    padding: 6,
    alignItems: 'center',
    justifyContent: 'center',
  };

  // 1️ Load session token
  useEffect(() => {
    AsyncStorage.getItem('sessionToken')
      .then(t => t && setToken(t))
      .catch(err => console.warn('EditTravelPreferences: AsyncStorage error', err));
  }, []);

  // 2️ Fetch userId
  useEffect(() => {
    if (!token) return;
    (async () => {
      try {
        const meRes = await fetch(`${API}/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!meRes.ok) throw new Error(`me HTTP ${meRes.status}`);
        const me = await meRes.json();
        setUserId(me.user_id);
      } catch (err) {
        console.warn('EditTravelPreferences: error fetching user', err);
      }
    })();
  }, [token]);

  // 3️ Load quiz questions
  useEffect(() => {
    fetch(`${API}/account/quiz/questions`)
      .then(r => r.json())
      .then(setQuestions)
      .catch(err => console.warn('EditTravelPreferences: questions error', err));
  }, []);

  // 4️ Load saved responses
  useEffect(() => {
    if (!token || !userId || questions.length === 0) return;

    fetch(`${API}/account/quiz/response?user_id=${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(r => {
        if (!r.ok) throw new Error(`response HTTP ${r.status}`);
        return r.json();
      })
      .then(raw => {
        const initial = {};
        questions.forEach(q => {
          const labels = Array.isArray(raw[q.id]) ? raw[q.id] : [];
          const idxs = labels.reduce((acc, label) => {
            const idx = q.options.findIndex(opt => opt === label);
            if (idx >= 0) acc.push(idx);
            return acc;
          }, []);
          initial[q.id] = new Set(idxs);
        });
        setAnswers(initial);
      })
      .catch(err => console.warn('EditTravelPreferences: response error', err));
  }, [token, userId, questions]);

  function toggleOption(qId, optIdx) {
    setAnswers(curr => {
      const next = { ...curr };
      const setForQ = new Set(next[qId] || []);
      if (setForQ.has(optIdx)) setForQ.delete(optIdx);
      else setForQ.add(optIdx);
      next[qId] = setForQ;
      return next;
    });
  }

  async function handleNextOrSave() {
    if (current < questions.length - 1) {
      setCurrent(current + 1);
      return;
    }
    const payload = Object.fromEntries(
      Object.entries(answers).map(([qid, setIdx]) => [qid, Array.from(setIdx)])
    );
    try {
      const res = await fetch(`${API}/account/quiz/response`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          user_id: userId,
          response: payload,
        }),
      });
      if (!res.ok) {
        console.error('Save failed:', await res.text());
        return;
      }
      setScreen('manageAccount');
    } catch (err) {
      console.error('EditTravelPreferences: save error', err);
    }
  }

  if (questions.length === 0) {
    return (
      <SafeAreaView
        style={[
          styles.container,
          { backgroundColor: isDarkTheme ? '#000' : '#fff' },
        ]}
      >
        <StatusBar
          barStyle={isDarkTheme ? 'light-content' : 'dark-content'}
          backgroundColor={isDarkTheme ? '#000' : '#2563eb'}
        />
        <Text
          style={[
            styles.loading,
            { color: isDarkTheme ? '#fff' : '#000' },
          ]}
        >
          Loading questions…
        </Text>
      </SafeAreaView>
    );
  }

  const q = questions[current];
  const selected = answers[q.id] || new Set();

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: isDarkTheme ? '#000' : '#fff' },
      ]}
    >
      <StatusBar
        barStyle={isDarkTheme ? 'light-content' : 'dark-content'}
        backgroundColor={isDarkTheme ? '#000' : '#2563eb'}
      />

      {/* Header */}
      <View style={styles.header}>
        <Pressable
          onPress={() => setScreen('manageAccount')}
          style={({ pressed }) => [
            whiteCircle,
            pressed && { opacity: 0.7 },
          ]}
        >
          <Ionicons name="arrow-back" size={22} color="#000" />
        </Pressable>
        <Text
          style={[
            styles.headerTitle,
            { color: isDarkTheme ? '#fff' : '#000' },
          ]}
        >
          Question {current + 1} of {questions.length}
        </Text>
      </View>

      {/* Card */}
      <View
        style={[
          styles.card,
          {
            backgroundColor: isDarkTheme ? '#111' : '#fff',
            borderColor: isDarkTheme ? '#fff' : '#ddd',
            borderWidth: 1,
          },
        ]}
      >
        <ScrollView
          contentContainerStyle={styles.cardContent}
          showsVerticalScrollIndicator={false}
        >
          <Text
            style={[
              styles.questionText,
              { color: isDarkTheme ? '#fff' : '#000' },
            ]}
          >
            {q.question}
          </Text>
          <View style={styles.optionsRow}>
            {q.options.map((opt, idx) => {
              const isSel = selected.has(idx);
              return (
                <Pressable
                  key={idx}
                  onPress={() => toggleOption(q.id, idx)}
                  style={[
                    styles.optionButton,
                    {
                      borderColor: isDarkTheme ? '#fff' : '#000',
                      backgroundColor: isSel
                        ? isDarkTheme
                          ? '#fff'
                          : '#000'
                        : 'transparent',
                    },
                  ]}
                >
                  <Text
                    style={{
                      color: isSel
                        ? isDarkTheme
                          ? '#000'
                          : '#fff'
                        : isDarkTheme
                          ? '#fff'
                          : '#000',
                    }}
                  >
                    {opt}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </ScrollView>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Pressable
          style={({ pressed }) => [
            {
              backgroundColor: isDarkTheme ? '#fff' : '#000',
              borderRadius: 12,
              paddingVertical: 12,
              alignItems: 'center',
              borderWidth: 1,
              borderColor: isDarkTheme ? '#fff' : '#000',
              opacity: pressed ? 0.8 : 1,
            },
          ]}
          onPress={handleNextOrSave}
        >
          <Text
            style={{
              color: isDarkTheme ? '#000' : '#fff',
              fontWeight: '700',
              fontSize: 16,
            }}
          >
            {current < questions.length - 1 ? 'Next' : 'Save'}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
