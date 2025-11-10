// app/components/QuizPage.jsx
import React, { useContext, useState, useEffect } from 'react';
import {
  Platform,
  ActivityIndicator,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Checkbox } from 'react-native-paper';
import { ScreenContext } from './App';
import styles from './styleSheets/QuizPageStyles';
import { useSelector } from 'react-redux';
import { selectBackendBaseUrl } from '../../redux/backendAddressSlice';




export default function QuizPage() {
  const { setScreen } = useContext(ScreenContext);

  const [quizQuestions, setQuizQuestions] = useState([]);
  const [preferences, setPreferences] = useState([]);
  const [travelerPurposes, setTravelerPurposes] = useState([]);
  const [travelStyles, setTravelStyles] = useState([]);
  const [preferredDistricts, setPreferredDistricts] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');

  const backendBaseUrl = useSelector(selectBackendBaseUrl);
  const API_BASE_URL =
    Platform.OS === 'web' ? 'http://localhost:3000' : backendBaseUrl;


  // Load questions from backend
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/quiz/questions`);
        const { questions } = await res.json();
        setQuizQuestions(questions);
      } catch (err) {
        console.error('Failed to load quiz questions:', err);
        setError('Could not load questions');
      }
    })();
  }, []);

  const toggleCheckbox = (value, list, setter) => {
    if (list.includes(value)) {
      setter(list.filter(item => item !== value));
    } else {
      setter([...list, value]);
    }
  };

  const handleNext = async () => {
    setLoading(true);
    setError('');
    try {
      // 1️⃣ Get session token
      const token = await AsyncStorage.getItem('sessionToken');
      if (!token) throw new Error('Not authenticated');

      // 2️⃣ Lookup our user_id
      const meRes = await fetch(`${API_BASE_URL}/auth/me`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!meRes.ok) throw new Error(`me HTTP ${meRes.status}`);
      const me = await meRes.json();
      console.log('QuizPage: /auth/me →', me);

      const userId = me.user_id;
      if (!userId) throw new Error('user_id not returned from /auth/me');

      // 3️⃣ Build the response map { questionId: [optIdx,...], … }
      const responseMapping = {};
      quizQuestions.forEach(q => {
        // parse options
        const opts = typeof q.question_options === 'string'
          ? JSON.parse(q.question_options)
          : q.question_options;

        // pick the right state array
        let selectedStrings = [];
        switch (q.question_id) {
          case 1:
            selectedStrings = preferences;
            break;
          case 2:
            selectedStrings = travelerPurposes;
            break;
          case 3:
            selectedStrings = travelStyles;
            break;
          case 4:
            selectedStrings = preferredDistricts;
            break;
          default:
            selectedStrings = [];
        }

        // map strings → indices
        const idxs = selectedStrings
          .map(str => opts.indexOf(str))
          .filter(i => i >= 0);

        responseMapping[q.question_id] = idxs;
      });
      console.log('QuizPage: responseMapping →', responseMapping);

      // 4️⃣ Send to backend
      const res = await fetch(
  `${API_BASE_URL}/auth/quiz/response`,  // <-- include the `/auth` prefix
  {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      user_id: userId,
      response: responseMapping
    })
  }
);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save quiz responses');

      // 5️⃣ Navigate home
      setScreen('home');
    } catch (err) {
      console.error('QuizPage.handleNext error:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {quizQuestions.map(q => {
        const opts = typeof q.question_options === 'string'
          ? JSON.parse(q.question_options)
          : q.question_options;

        let list, setter;
        switch (q.question_id) {
          case 1:
            list = preferences; setter = setPreferences;
            break;
          case 2:
            list = travelerPurposes; setter = setTravelerPurposes;
            break;
          case 3:
            list = travelStyles; setter = setTravelStyles;
            break;
          case 4:
            list = preferredDistricts; setter = setPreferredDistricts;
            break;
          default:
            return null;
        }

        return (
          <View key={q.question_id} style={styles.box}>
            <Text style={styles.question}>{q.question}</Text>
            {opts.map(option => (
              <View key={option} style={styles.checkboxRow}>
                <Checkbox
                  status={list.includes(option) ? 'checked' : 'unchecked'}
                  onPress={() => toggleCheckbox(option, list, setter)}
                />
                <Text>{option}</Text>
              </View>
            ))}
          </View>
        );
      })}

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TouchableOpacity
        style={[styles.nextButton, loading && { opacity: 0.6 }]}
        onPress={handleNext}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.nextButtonText}>Next</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}
