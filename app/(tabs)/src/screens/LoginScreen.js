import React, { useState, useContext } from "react";
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, StyleSheet } from "react-native";
import { AuthContext } from "../state/authContext";

export default function LoginScreen() {
  const { signIn } = useContext(AuthContext);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [tenantKey, setTenantKey] = useState(""); // e.g., "demo_school_db"
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const onSubmit = async () => {
    setErr("");
    setLoading(true);
    try {
      await signIn({ username, password, tenantKey });
      // navigate to app home
    } catch (e) {
      setErr(e.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>Sign in</Text>
      <TextInput placeholder="Tenant / School Key" style={styles.input} value={tenantKey} onChangeText={setTenantKey} autoCapitalize="none" />
      <TextInput placeholder="Username" style={styles.input} value={username} onChangeText={setUsername} autoCapitalize="none" />
      <TextInput placeholder="Password" style={styles.input} value={password} onChangeText={setPassword} secureTextEntry />
      {err ? <Text style={styles.error}>{err}</Text> : null}
      <TouchableOpacity style={styles.btn} onPress={onSubmit} disabled={loading}>
        {loading ? <ActivityIndicator /> : <Text style={styles.btnText}>Login</Text>}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex:1, justifyContent:"center", padding:20, gap:12 },
  title: { fontSize:24, fontWeight:"700", marginBottom:8 },
  input: { borderWidth:1, borderColor:"#ddd", borderRadius:12, padding:12 },
  btn: { backgroundColor:"#1f6feb", borderRadius:12, padding:14, alignItems:"center" },
  btnText: { color:"#fff", fontWeight:"700" },
  error: { color:"crimson" }
});
