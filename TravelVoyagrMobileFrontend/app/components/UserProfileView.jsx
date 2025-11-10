// components/UserProfileView.jsx
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

import React, { useContext, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Linking,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { clearSelectedSearchUser } from '../../redux/selectedSearchUser';
import { ScreenContext } from './App';
import styles from './styleSheets/UserProfileStyles';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';



import { selectBackendBaseUrl } from '../../redux/backendAddressSlice';






export default function UserProfileView() {
  const { setScreen }     = useContext(ScreenContext);
  const dispatch          = useDispatch();
  const reduxUser         = useSelector(state => state.selectedSearchUser);

  const [profile, setProfile]               = useState(null);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [loadingReq, setLoadingReq]         = useState(false);
  const [requestSent, setRequestSent]       = useState(false);
  const [isMutual, setIsMutual]             = useState(false);
  const [compat, setCompat]                 = useState(null);
  const [loadingCompat, setLoadingCompat]   = useState(true);
  const [prefs, setPrefs] = useState([]);
  const [loadingPrefs, setLoadingPrefs] = useState(true);
  const [hidePic, setHidePic] = useState(false);
  const [hideEmailFlag, setHideEmailFlag] = useState(false);
  const [hidePrefsFlag, setHidePrefsFlag] = useState(false);
  const [isBlocked, setIsBlocked] = useState(false);
  const [blockedByOther, setBlockedByOther] = useState(false);
  const [showReportOptions, setShowReportOptions] = useState(false);
  const [reporting, setReporting] = useState(false);
  const [viewerProfile, setViewerProfile] = useState(null);
  const [viewerPrefs, setViewerPrefs] = useState([]);
  const [loadingViewer, setLoadingViewer] = useState(true);
  const [loadingViewerPrefs, setLoadingViewerPrefs] = useState(true);
  const [otherOpen, setOtherOpen] = useState(false); 
  const [otherText, setOtherText] = useState('');
  const [hasIncomingRequest, setHasIncomingRequest] = useState(false);

  const backendBaseUrl = useSelector(selectBackendBaseUrl);
  const API_BASE_URL =
    Platform.OS === 'web' ? 'http://localhost:3000' : backendBaseUrl;


  // selectedSearchUser IS the logged-in user's id
const viewerId = reduxUser ?? null; // string or number

  // Load full profile details
  useEffect(() => {
    if (!reduxUser?.user_id) return;
    (async () => {
      setLoadingProfile(true);
      try {
        const token = await AsyncStorage.getItem('sessionToken');
        if (!token) throw new Error('Missing sessionToken');
        const res = await fetch(
          `${API_BASE_URL}/account/details?user_id=${reduxUser.user_id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        console.log('UserProfileView fetched details:', data);
        setProfile(data);
      } catch (err) {
        console.warn('Failed to load profile details', err);
        Alert.alert('Error', 'Could not load profile.');
      } finally {
        setLoadingProfile(false);
      }
    })();
  }, [reduxUser]);

  // Check if friend-request already sent
  useEffect(() => {
    if (!profile?.user_id) return;
    (async () => {
      try {
        const token = await AsyncStorage.getItem('sessionToken');
        if (!token) return;
        const res = await fetch(
          `${API_BASE_URL}/mutual/users/${profile.user_id}/request`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        const body = await res.json();
        if (res.ok && body.requested) setRequestSent(true);
      } catch (e) {
        console.warn('Error checking request status:', e);
      }
    })();
  }, [profile]);

  // Check if already mutual/following
  useEffect(() => {
    if (!profile?.user_id) return;
    (async () => {
      try {
        const token = await AsyncStorage.getItem('sessionToken');
        if (!token) return;
        const res = await fetch(
          `${API_BASE_URL}/mutual/members`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const body = await res.json(); // { count, list: [ { user_id, … }, … ] }
        const mutualIds = Array.isArray(body.list)
          ? body.list.map(u => u.user_id)
          : [];
        setIsMutual(mutualIds.includes(profile.user_id));
      } catch (e) {
        console.warn('Error fetching mutual members:', e);
      }
    })();
  }, [profile]);

  // Fetch compatibility %
  useEffect(() => {
    if (!profile?.user_id) return;
    (async () => {
      try {
        const token = await AsyncStorage.getItem('sessionToken');
        if (!token) return;
        const res = await fetch(
          `${API_BASE_URL}/account/compatibility?other_user_id=${profile.user_id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const { percentage } = await res.json();
        console.log('Compatibility percentage:', percentage);
        setCompat(percentage);
      } catch (e) {
        console.error('Error loading compatibility:', e);
      } finally {
        setLoadingCompat(false);
      }
    })();
  }, [profile]);

  const handleBackPress = () => {
    dispatch(clearSelectedSearchUser());
    setScreen('home');
  };

  useEffect(() => {
  if (!profile?.user_id) return;
  (async () => {
    try {
      setLoadingPrefs(true);
      const token = await AsyncStorage.getItem('sessionToken');
      if (!token) throw new Error('Missing sessionToken');
      const res = await fetch(
        `${API_BASE_URL}/users/preferences?user_id=${profile.user_id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json(); // { preferences: [{question_id, question, selected: [..]}] }
      setPrefs(Array.isArray(data.preferences) ? data.preferences : []);
    } catch (e) {
      console.warn('Error loading preferences:', e);
    } finally {
      setLoadingPrefs(false);
    }
  })();
}, [profile]);

useEffect(() => {
  if (!profile?.user_id || !viewerId) return;

  (async () => {
    try {
      // Profile Picture
      const picRes = await fetch(`${API_BASE_URL}/mutual/hideProfilePicture`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: profile.user_id }),
      });
      const picJson = await picRes.json();
      setHidePic(decideHide(picJson, viewerId));

      // Email
      const emailRes = await fetch(`${API_BASE_URL}/mutual/hideEmail`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: profile.user_id }),
      });
      const emailJson = await emailRes.json();
      setHideEmailFlag(decideHide(emailJson, viewerId));

      // Preferences
      const prefRes = await fetch(`${API_BASE_URL}/mutual/hidePreferences`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: profile.user_id }),
      });
      const prefJson = await prefRes.json();
      setHidePrefsFlag(decideHide(prefJson, viewerId));
    } catch (e) {
      console.warn('Error checking hide settings:', e);
    }
  })();
}, [profile, viewerId]);

// check block status when profile changes
useEffect(() => {
  (async () => {
    if (!profile?.user_id) return;
    try {
      const token = await AsyncStorage.getItem('sessionToken');
      if (!token) return;
      const res = await fetch(
        `${API_BASE_URL}/mutual/block/status?other_id=${encodeURIComponent(String(profile.user_id))}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (!res.ok) return;
      const data = await res.json(); // { blocked: boolean }
      setIsBlocked(!!data.blocked);
    } catch (e) {
      console.warn('Error fetching block status:', e);
    }
  })();
}, [profile?.user_id]);

useEffect(() => {
  (async () => {
    if (!profile?.user_id) return;
    try {
      const token = await AsyncStorage.getItem('sessionToken');
      if (!token) return;

      const res = await fetch(`${API_BASE_URL}/mutual/blockers/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        setBlockedByOther(false);
        return;
      }
      const data = await res.json(); // { blockers: [userId, ...] }
      const blockers = Array.isArray(data.blockers) ? data.blockers.map(String) : [];
      setBlockedByOther(blockers.includes(String(profile.user_id)));
    } catch (e) {
      console.warn('Error checking if blocked by other:', e);
      setBlockedByOther(false);
    }
  })();
}, [profile?.user_id]);

// Load viewer (logged-in user) details
useEffect(() => {
  if (!viewerId) return;
  (async () => {
    setLoadingViewer(true);
    try {
      const token = await AsyncStorage.getItem('sessionToken');
      if (!token) throw new Error('Missing sessionToken');
      const res = await fetch(`${API_BASE_URL}/account/details?user_id=${viewerId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setViewerProfile(data);
    } catch (e) {
      console.warn('Failed to load viewer details', e);
    } finally {
      setLoadingViewer(false);
    }
  })();
}, [viewerId]);

// Load viewer (logged-in user) preferences
useEffect(() => {
  if (!viewerId) return;
  (async () => {
    setLoadingViewerPrefs(true);
    try {
      const token = await AsyncStorage.getItem('sessionToken');
      if (!token) throw new Error('Missing sessionToken');
      const res = await fetch(
        `${API_BASE_URL}/users/preferences?user_id=${viewerId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setViewerPrefs(Array.isArray(data.preferences) ? data.preferences : []);
    } catch (e) {
      console.warn('Error loading viewer preferences:', e);
    } finally {
      setLoadingViewerPrefs(false);
    }
  })();
}, [viewerId]);

useEffect(() => {
  if (!profile?.user_id) return;
  (async () => {
    try {
      const token = await AsyncStorage.getItem('sessionToken');
      if (!token) return;
      const res = await fetch(`${API_BASE_URL}/mutual/requests`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) return;
      const body = await res.json(); // { count, list: [...] }
      const incomingIds = Array.isArray(body.list)
        ? body.list.map(u => u.user_id)
        : [];
      setHasIncomingRequest(incomingIds.includes(profile.user_id));
    } catch (e) {
      console.warn('Error checking incoming requests:', e);
    }
  })();
}, [profile]);



const decideHide = (result, viewer) => {
  // 0 => show, 1 => hide everyone, [ids] => hide if viewer is in the list
  if (result === 0) return false;
  if (result === 1) return true;

  if (Array.isArray(result)) {
    const v = String(viewer);
    return result.some(id => String(id) === v);
  }
  return false;
};


  // → Send a new friend request
  const sendFriendRequest = async () => {
    if (!profile?.user_id) return;
    setLoadingReq(true);
    try {
      const token = await AsyncStorage.getItem('sessionToken');
      const res = await fetch(
        `${API_BASE_URL}/mutual/users/${profile.user_id}/request`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (!res.ok) throw new Error((await res.json()).error || 'Request failed');
      setRequestSent(true);
      Alert.alert('Success', 'Friend request sent!');
    } catch (e) {
      Alert.alert('Error', e.message);
    } finally {
      setLoadingReq(false);
    }
  };

  const acceptRequest = async () => {
  if (!profile?.user_id) return;
  setLoadingReq(true);
  try {
    const token = await AsyncStorage.getItem('sessionToken');
    const res = await fetch(
      `${API_BASE_URL}/mutual/requests/${profile.user_id}/accept`,
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    if (!res.ok) throw new Error((await res.json()).error || 'Accept failed');
    setIsMutual(true);
    setHasIncomingRequest(false);
    Alert.alert('Success', 'Request accepted.');
  } catch (e) {
    Alert.alert('Error', e.message);
  } finally {
    setLoadingReq(false);
  }
};

  // → Cancel a pending friend request
  const cancelFriendRequest = async () => {
    if (!profile?.user_id) return;
    setLoadingReq(true);
    try {
      const token = await AsyncStorage.getItem('sessionToken');
      const res = await fetch(
        `${API_BASE_URL}/mutual/users/${profile.user_id}/cancel-request`,
        {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (!res.ok) throw new Error((await res.json()).error || 'Cancel failed');
      setRequestSent(false);
      Alert.alert('Success', 'Friend request cancelled.');
    } catch (e) {
      Alert.alert('Error', e.message);
    } finally {
      setLoadingReq(false);
    }
  };

  // → Unfollow a mutual connection
  const handleUnfollow = async () => {
    if (!profile?.user_id) return;
    setLoadingReq(true);
    try {
      const token = await AsyncStorage.getItem('sessionToken');
      const res = await fetch(
        `${API_BASE_URL}/mutual/members/${profile.user_id}/unfollow`,
        {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (!res.ok) throw new Error((await res.json()).error || 'Unfollow failed');
      setIsMutual(false);
      Alert.alert('Success', 'You have unfollowed this user.');
    } catch (e) {
      Alert.alert('Error', e.message);
    } finally {
      setLoadingReq(false);
    }
  };

 const handleBlock = async () => {
  if (!profile?.user_id) return;
  setLoadingReq(true);
  try {
    const token = await AsyncStorage.getItem('sessionToken');
    if (!token) {
      Alert.alert('Error', 'Missing session token');
      return;
    }

    // 1) Block
    const res = await fetch(`${API_BASE_URL}/mutual/block`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ blocked_id: String(profile.user_id) }),
    });
    const body = await res.json();
    if (!res.ok) throw new Error(body.error || 'Failed to block user');

    // 2) If following each other, unfollow (and hide that button)
    if (isMutual) {
      try {
        await fetch(`${API_BASE_URL}/mutual/members/${profile.user_id}/unfollow`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
        });
        // Update local UI state to reflect unfollow
        setIsMutual(false);
      } catch (e) {
        console.warn('Unfollow after block failed (non-fatal):', e);
      }
    }

    // 3) Hide friend-request buttons and flip to "Unblock"
    setRequestSent(false);
    setIsBlocked(true);

    Alert.alert('Blocked', 'You will no longer see this user.');
  } catch (e) {
    Alert.alert('Error', e.message);
  } finally {
    setLoadingReq(false);
  }
};

const handleUnblock = async () => {
  if (!profile?.user_id) return;
  setLoadingReq(true);
  try {
    const token = await AsyncStorage.getItem('sessionToken');
    if (!token) {
      Alert.alert('Error', 'Missing session token');
      return;
    }
    const res = await fetch(`${API_BASE_URL}/mutual/unblock`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ blocked_id: String(profile.user_id) }),
    });
    const body = await res.json();
    if (!res.ok) throw new Error(body.error || 'Failed to unblock user');

    // After unblocking:
    setIsBlocked(false);
    // Friend request control becomes visible again (since isBlocked is now false)
    // requestSent remains false; user can send a new request
    Alert.alert('Unblocked', 'You can interact with this user again.');
  } catch (e) {
    Alert.alert('Error', e.message);
  } finally {
    setLoadingReq(false);
  }
};

const confirmAndSubmit = (reasonText) => {
  Alert.alert(
    'Confirm report',
    `Report @${profile?.username || 'this user'} for:\n\n${reasonText}`,
    [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Report', style: 'destructive', onPress: () => submitReport(reasonText) },
    ]
  );
};

const submitReport = async (reasonText) => {
  if (!profile?.user_id) return;
  try {
    setReporting(true);
    const token = await AsyncStorage.getItem('sessionToken');
    const res = await fetch(`${API_BASE_URL}/users/reported_users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        user_id: profile.user_id,
        username: profile.username,
        // send the free-text (or preset) itself as the reason
        reason: reasonText,
      }),
    });
    const body = await res.json();
    if (!res.ok) throw new Error(body.error || 'Report failed');
    Alert.alert('Reported', 'Thank you. We have received your report.');
    setOtherText('');
    setOtherOpen(false);
    setShowReportOptions(false);
  } catch (e) {
    Alert.alert('Error', e.message);
  } finally {
    setReporting(false);
  }
};
  

  if (loadingProfile || !profile) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (loadingProfile || !profile) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" />
    </View>
  );
}


if (blockedByOther) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Back */}
      <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
        <Ionicons name="arrow-back" size={24} color="black" />
      </TouchableOpacity>

      <View style={styles.box}>
        <Text style={styles.infoText}>User Profile Details Are Hidden</Text>
      </View>
    </ScrollView>
  );
}

 // Compute age with detailed logging and correct handling
  let age = null;
  if (profile.birth_date) {
    console.log('Raw birth_date:', profile.birth_date);
    const birthDate = new Date(profile.birth_date);
    const today = new Date();
    console.log('Parsed birthDate:', birthDate, 'Today:', today);
    let years = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      years--;
    }
    age = years;
    console.log('Computed age:', age);
  }

  // Avatar URL
  const avatarUri = profile.profile_picture
    ? `${API_BASE_URL}/account/profileImage/${profile.profile_picture}`
    : null;

  // Social links
  const links = profile.social_links || {};
  const openLink = url => {
    Linking.openURL(url).catch(err => console.warn('Failed to open URL', err));
  };


  // Simple HTML escape to avoid breaking the PDF HTML
const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');

// Find common preferences by question & overlapping selected options
const computeCommonPrefs = (prefsA = [], prefsB = []) => {
  const mapA = new Map(prefsA.map(p => [p.question_id, new Set(p.selected || [])]));
  const commons = [];

  for (const p of prefsB) {
    const setA = mapA.get(p.question_id);
    if (!setA) continue;

    const overlap = (p.selected || []).filter(opt => setA.has(opt));
    if (overlap.length > 0) {
      commons.push({
        question_id: p.question_id,
        question: p.question,
        selected: overlap,
      });
    }
  }
  return commons.sort((a,b)=>a.question_id-b.question_id);
};

const fmtName = (u) => `${u?.first_name ?? ''} ${u?.last_name ?? ''}`.trim();
const fmtGender = (g) => (g === 'M' ? 'Male' : g === 'F' ? 'Female' : (g || '—'));



const handleDownloadCompatibilityReport = async () => {
  try {
    const userName = esc(profile.username || '—');
    const fullName = hideEmailFlag
      ? 'Hidden'
      : esc(`${profile.first_name || ''} ${profile.last_name || ''}`.trim() || '—');
    const scoreDisplay = compat != null ? `${compat}%` : '—';

    const htmlContent = `
      <html>
        <head>
          <meta charset="utf-8" />
          <style>
            body {
              font-family: Arial, sans-serif;
              padding: 40px;
              background-color: #f9fafb;
              color: #111827;
            }
            h1 {
              text-align: center;
              color: #2563EB;
              margin-bottom: 30px;
            }
            .box {
              background: white;
              border: 1px solid #e5e7eb;
              border-radius: 12px;
              padding: 20px;
              box-shadow: 0 2px 5px rgba(0,0,0,0.05);
            }
            .row {
              margin-bottom: 12px;
            }
            .label {
              font-weight: 600;
              color: #1f2937;
            }
            .badge {
              display: inline-block;
              background: #e0f2fe;
              color: #0369a1;
              border-radius: 6px;
              padding: 4px 10px;
              margin: 3px;
              font-size: 12px;
            }
          </style>
        </head>
        <body>
          <h1>Compatibility Report</h1>
          <div class="box">
            <div class="row"><span class="label">Username:</span> ${userName}</div>
            <div class="row"><span class="label">Name:</span> ${fullName}</div>
            <div class="row"><span class="label">Compatibility Score:</span> <span style="color:#16a34a;">${scoreDisplay}</span></div>
          </div>
          <h2 style="margin-top:30px; color:#1f2937;">Travel Preferences</h2>
          ${
            hidePrefsFlag
              ? '<p><i>Preferences hidden.</i></p>'
              : prefs && prefs.length
              ? prefs
                  .map(
                    item => `
                      <div style="margin-bottom:10px;">
                        <b>${esc(item.question)}</b><br/>
                        ${(item.selected || [])
                          .map(opt => `<span class="badge">${esc(opt)}</span>`)
                          .join('')}
                      </div>`
                  )
                  .join('')
              : '<p><i>No preferences available.</i></p>'
          }
          <p style="text-align:center; margin-top:40px; font-size:12px; color:#6b7280;">
            Generated by TravelVoyagr
          </p>
        </body>
      </html>
    `;

    // ✅ Native (mobile)
    if (Platform.OS !== 'web') {
      const { uri } = await Print.printToFileAsync({ html: htmlContent });
      await Sharing.shareAsync(uri);
      return;
    }

    // ✅ Web (just like DetailedTrip)
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Compatibility_Report_${profile.username || 'user'}.html`;
    link.click();
    URL.revokeObjectURL(url);
    alert('📄 Compatibility Report HTML file downloaded! (PDF on mobile)');
  } catch (err) {
    console.error(err);
    Alert.alert('Error', 'Failed to create compatibility report');
  }
};



 






    










  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Back */}
      <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
        <Ionicons name="arrow-back" size={24} color="black" />
      </TouchableOpacity>

      {/* Profile Image */}
      <Image
        source={
          !hidePic && avatarUri
            ? { uri: avatarUri }
            : require('../icons/userAvatar.png')
        }
        style={styles.profileImage}
/>


      {/* Basic Info */}
      <View style={styles.box}>
        <Text style={styles.infoText}>Username: {profile.username}</Text>
        <Text style={styles.infoText}>
  Name:{' '}
  {hideEmailFlag
    ? 'Hidden'
    : `${profile.first_name || ''} ${profile.last_name || ''}`.trim() || '—'}
</Text>
        {age !== null && <Text style={styles.infoText}>Age: {age}</Text>}
        {profile.gender && (
          <Text style={styles.infoText}>
            Gender:{' '}
            {profile.gender === 'M'
              ? 'Male'
              : profile.gender === 'F'
              ? 'Female'
              : 'Other'}
          </Text>
        )}
        {profile.email && (
          <Text style={styles.infoText}>
            Email: {hideEmailFlag ? 'Hidden' : profile.email}
          </Text>
        )}

      </View>

      {/* Compatibility */}
      <View style={styles.box}>
        <Image
          source={require('../icons/speedometer.png')}
          style={styles.speedometer}
        />
        <Text style={styles.scoreTitle}>Compatibility Score</Text>
        {loadingCompat ? (
          <ActivityIndicator style={{ marginVertical: 10 }} />
        ) : (
          <Text style={styles.score}>
            {compat != null ? `${compat}%` : '—'}
          </Text>
        )}
        <Text style={styles.note}>*Based on common travel preferences</Text>
      </View>

      {/* Preferences */}
    <View style={styles.box}>
      <Text style={styles.sectionTitle}>Preferences</Text>
      {loadingPrefs ? (
  <ActivityIndicator style={{ marginVertical: 10 }} />
) : hidePrefsFlag ? (
  <Text style={styles.note}>Preferences Hidden.</Text>
) : prefs.length === 0 ? (
  <Text style={styles.note}>No preferences available.</Text>
) : (
  prefs.map(item => (
    <View key={item.question_id} style={{ marginBottom: 12 }}>
      <Text style={styles.prefQuestion}>{item.question}</Text>
      <View style={styles.tagContainer}>
        {item.selected.map((opt, idx) => (
          <View key={idx} style={styles.tagPill}>
            <Text style={styles.tagText}>{opt}</Text>
          </View>
        ))}
      </View>
    </View>
  ))
)}

    </View>


      {/* Social Links */}
      <View style={styles.box}>
        {links.facebook && (
          <TouchableOpacity onPress={() => openLink(links.facebook)}>
            <Text style={styles.linkText}>Facebook: {links.facebook}</Text>
          </TouchableOpacity>
        )}
        {links.instagram && (
          <TouchableOpacity onPress={() => openLink(links.instagram)}>
            <Text style={styles.linkText}>Instagram: {links.instagram}</Text>
          </TouchableOpacity>
        )}
        {links.snapchat && (
          <TouchableOpacity onPress={() => openLink(links.snapchat)}>
            <Text style={styles.linkText}>Snapchat: {links.snapchat}</Text>
          </TouchableOpacity>
        )}
        {links.whatsapp && (
          <TouchableOpacity onPress={() => openLink(links.whatsapp)}>
            <Text style={styles.linkText}>WhatsApp: {links.whatsapp}</Text>
          </TouchableOpacity>
        )}
      </View>

     {/* Friend / Cancel / Unfollow / Accept */}
{!isBlocked && (
  <View style={styles.box}>
    {isMutual ? (
      // Already mutual → show Unfollow
      <TouchableOpacity
        style={styles.friendRequestButton}
        onPress={handleUnfollow}
        disabled={loadingReq}
      >
        {loadingReq ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Unfollow</Text>
        )}
      </TouchableOpacity>
    ) : hasIncomingRequest ? (
      // Incoming request → show Accept
      <TouchableOpacity
        style={styles.friendRequestButton}
        onPress={acceptRequest}
        disabled={loadingReq}
      >
        {loadingReq ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Accept Request</Text>
        )}
      </TouchableOpacity>
    ) : requestSent ? (
      // I already sent a request → show Cancel
      <TouchableOpacity
        style={styles.friendRequestButton}
        onPress={cancelFriendRequest}
        disabled={loadingReq}
      >
        {loadingReq ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Cancel Request</Text>
        )}
      </TouchableOpacity>
    ) : (
      // No requests, not mutual → optionally show Send
      <TouchableOpacity
        style={styles.friendRequestButton}
        onPress={sendFriendRequest}
        disabled={loadingReq}
      >
        {loadingReq ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Send a Friend Request</Text>
        )}
      </TouchableOpacity>
    )}
  </View>
)}


{/* View Past Experiences */}
      <View style={[styles.box, { alignItems: 'center' }]}>
  <TouchableOpacity
    style={styles.secondaryButton}
    onPress={() => setScreen('viewPastExperiences')}
  >
    <Text style={styles.secondaryButtonText}>View Past Experiences</Text>
  </TouchableOpacity>
</View>




        {/* Block / Report */}
<View style={styles.actionButtonsContainer}>
  <TouchableOpacity
    style={styles.blockButton}
    onPress={isBlocked ? handleUnblock : handleBlock}
    disabled={loadingReq}
  >
    {loadingReq ? (
      <ActivityIndicator color="#fff" />
    ) : (
      <Text style={styles.buttonText}>{isBlocked ? 'Unblock' : 'Block'}</Text>
    )}
  </TouchableOpacity>

  <TouchableOpacity
  style={styles.reportButton}
  onPress={() => setShowReportOptions(true)}
  disabled={loadingReq}
>
  <Text style={styles.buttonText}>Report</Text>
</TouchableOpacity>

</View>

      {/* Download Compatibility Report */}
      <TouchableOpacity
  style={styles.downloadButton}
  onPress={handleDownloadCompatibilityReport}
>
  <Text style={styles.downloadButtonText}>Share Compatibility Report</Text>
  <Image source={require('../icons/downloading.png')} style={styles.downloadIcon} />
</TouchableOpacity>

    {showReportOptions && (
  <View style={styles.reportOverlay}>
    <View style={styles.reportBox}>
      <Text style={styles.sectionTitle}>Select a reason</Text>

      {['Harassment', 'Spam', 'Inappropriate Content'].map((reason, idx) => (
        <TouchableOpacity
          key={idx}
          style={styles.reasonButton}
          disabled={reporting}
          onPress={async () => {
            if (!profile?.user_id) return;
            try {
              setReporting(true);
              const token = await AsyncStorage.getItem('sessionToken');
              const res = await fetch(`${API_BASE_URL}/users/reported_users`, {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                  user_id: profile.user_id,
                  username: profile.username,
                  reason,
                }),
              });
              const body = await res.json();
              if (!res.ok) throw new Error(body.error || 'Report failed');
              Alert.alert('Reported', 'Thank you. We have received your report.');
              setShowReportOptions(false);
            } catch (e) {
              Alert.alert('Error', e.message);
            } finally {
              setReporting(false);
            }
          }}
        >
          <Text style={styles.buttonText}>{reason}</Text>
        </TouchableOpacity>
      ))}

      {/* OTHER option */}
      <TouchableOpacity
        style={styles.reasonButton}
        onPress={() => setOtherOpen((v) => !v)}
        disabled={reporting}
      >
        <Text style={styles.buttonText}>{otherOpen ? 'Other (hide input)' : 'Other'}</Text>
      </TouchableOpacity>

      {otherOpen && (
        <>
          <TextInput
            style={styles.otherInput}
            placeholder="Describe the issue (max 500 characters)"
            multiline
            maxLength={500}
            value={otherText}
            onChangeText={setOtherText}
            editable={!reporting}
          />
          <Text style={styles.charCount}>
            {500 - otherText.length} characters left
          </Text>

          <TouchableOpacity
            style={styles.reasonButton}
            disabled={reporting || otherText.trim().length === 0}
            onPress={async () => {
              if (!profile?.user_id) return;
              if (otherText.trim().length === 0) {
                Alert.alert('Required', 'Please type a description.');
                return;
              }
              try {
                setReporting(true);
                const token = await AsyncStorage.getItem('sessionToken');
                const res = await fetch(`${API_BASE_URL}/users/reported_users`, {
                  method: 'POST',
                  headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                  },
                  body: JSON.stringify({
                    user_id: profile.user_id,
                    username: profile.username,
                    // send the free-text itself as the reason
                    reason: otherText.trim(),
                  }),

                  
                });
                const body = await res.json();
                if (!res.ok) throw new Error(body.error || 'Report failed');
                Alert.alert('Reported', 'Thank you. We have received your report.');
                setOtherText('');
                setOtherOpen(false);
                setShowReportOptions(false);
              } catch (e) {
                Alert.alert('Error', e.message);
              } finally {
                setReporting(false);
              }
            }}
          >
            {reporting ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Submit</Text>
            )}
          </TouchableOpacity>
        </>
      )}

      {/* If you already had a cancel button, keep it; otherwise you can add: */}
      <TouchableOpacity
        style={styles.cancelButton}
        onPress={() => {
          setShowReportOptions(false);
          setOtherOpen(false);
          setOtherText('');
        }}
        disabled={reporting}
      >
        {reporting ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Cancel</Text>
        )}
      </TouchableOpacity>
    </View>
  </View>
)}


    </ScrollView>
  );
}
