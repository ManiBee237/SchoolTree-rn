// app/index.js
import React, { useState } from 'react';
import {
  View,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  StyleSheet,
} from 'react-native';
import { TextInput, Button, Text, HelperText } from 'react-native-paper';
import { useAuth } from '../app/(tabs)/src/state/authContext';

export default function Index() {
  const { isLoggedIn, login } = useAuth();
  const [tenantKey, setTenantKey] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  const onSubmit = async () => {
    setErr('');
    if (!tenantKey || !username || !password) {
      setErr('Please fill all fields');
      return;
    }
    setBusy(true);
    try {
      await login({ tenantKey, username, password });
    } catch (e) {
      setErr(e.message || 'Login failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.wrap} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.card}>
          <Text variant="titleLarge" style={styles.title}>Teacher Login</Text>

          {!!err && <Text style={styles.errorText}>{err}</Text>}

          <TextInput
            mode="outlined"
            label="Tenant / School Key"
            value={tenantKey}
            onChangeText={setTenantKey}
            autoCapitalize="none"
            style={styles.input}
          />
          <HelperText type="info">Usually your DB/school code</HelperText>

          <TextInput
            mode="outlined"
            label="Username"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
            style={styles.input}
          />

          <TextInput
            mode="outlined"
            label="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            style={styles.input}
          />

          <Button mode="contained" onPress={onSubmit} loading={busy} disabled={busy} style={styles.button}>
            Sign in
          </Button>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, padding: 16, justifyContent: 'center' },
  card: {
    gap: 8,
    padding: 20,
    borderRadius: 16,
    backgroundColor: '#fff',
    elevation: 2,
  },
  title: { textAlign: 'center', marginBottom: 8 },
  input: { backgroundColor: 'white' },
  button: { marginTop: 8 },
  errorText: { color: 'crimson', marginBottom: 4, textAlign: 'center' },
});
