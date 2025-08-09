import React, { useState, useEffect } from 'react';
import { Text, View, Button, Image, TextInput, ScrollView, Platform } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_BASE = "http://localhost:3000"; // change to your deployed web API base

export default function App() {
  const [imageUri, setImageUri] = useState(null);
  const [note, setNote] = useState('');
  const [result, setResult] = useState(null);
  const [userModel, setUserModel] = useState({});

  useEffect(() => {
    (async () => {
      if (Platform.OS !== 'web') {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
          alert('Permission required to access media library.');
        }
      }
      const saved = await AsyncStorage.getItem('focuslens_user_model');
      if (saved) setUserModel(JSON.parse(saved));
    })();
  }, []);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: false,
      quality: 0.8
    });
    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const analyze = async () => {
    if (!imageUri || !note) return alert('Pick an image/video and enter a note.');
    // MVP requires a public URL (upload-to-storage comes next).
    if (imageUri.startsWith("file:")) {
      alert("Upload to storage first, then use the public URL in dashboard (MVP).");
      return;
    }

    const r = await fetch(`${API_BASE}/api/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: imageUri, note, type: 'image' })
    });
    const j = await r.json();
    setResult(j);
    if (j.user_model) {
      setUserModel(j.user_model);
      await AsyncStorage.setItem('focuslens_user_model', JSON.stringify(j.user_model));
    }
  };

  return (
    <ScrollView contentContainerStyle={{ padding:16, gap:12 }}>
      <Text style={{ fontSize:24, fontWeight:'700' }}>FocusLens AI – Mobile</Text>
      <Button title="Pick from Camera Roll" onPress={pickImage} />
      {imageUri && <Image source={{ uri: imageUri }} style={{ width:'100%', height:240, borderRadius:12 }} />}
      <Text style={{ fontWeight:'600' }}>What should we verify / analyze?</Text>
      <TextInput
        style={{ borderWidth:1, borderColor:'#ddd', padding:12, borderRadius:10 }}
        placeholder="Short narrative"
        value={note}
        onChangeText={setNote}
        multiline
      />
      <Button title="Analyze" onPress={analyze} />

      {result && (
        <View style={{ borderWidth:1, borderColor:'#eee', padding:12, borderRadius:10 }}>
          <Text style={{ fontWeight:'700' }}>Summary</Text>
          <Text>{result.summary}</Text>
          <Text style={{ fontWeight:'700', marginTop:8 }}>Verification</Text>
          <Text>{result.verification}</Text>
          <Text style={{ fontWeight:'700', marginTop:8 }}>Recommendations</Text>
          {result.recommendations?.map((r, i) => <Text key={i}>• {r}</Text>)}
          {result.price_check && (<><Text style={{ fontWeight:'700', marginTop:8 }}>Price Check</Text><Text>{result.price_check}</Text></>)}
        </View>
      )}

      <View style={{ borderWidth:1, borderColor:'#eee', padding:12, borderRadius:10, marginTop:10 }}>
        <Text style={{ fontWeight:'700' }}>Your Model (local)</Text>
        <Text selectable>{JSON.stringify(userModel, null, 2)}</Text>
      </View>
    </ScrollView>
  );
}
