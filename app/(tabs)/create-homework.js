import React, { useEffect, useState } from 'react';
import { View, Alert } from 'react-native';
import { Appbar, Text, TextInput, Button, HelperText, Menu } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { fetchClassesForTeacher, createHomework } from '../(tabs)/teacher';
import { Redirect, router } from 'expo-router'

export default function CreateHomework() {
  const router = useRouter();
  const [classes, setClasses] = useState([]);
  const [classMenuVisible, setClassMenuVisible] = useState(false);
  const [activeClass, setActiveClass] = useState(null);

  const [subject, setSubject] = useState('Mathematics');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('2025-08-15');
  const [err, setErr] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => {
      const data = await fetchClassesForTeacher();
      setClasses(data);
      if (data[0]) setActiveClass(data[0]);
    })();
  }, []);

  const onSave = async () => {
    setErr('');
    if (!activeClass) return setErr('Select a class');
    if (!description.trim()) return setErr('Description is required');

    try {
      setSaving(true);
      const res = await createHomework({
        classId: activeClass.id,
        subject,
        description,
        dueDate
      });
      setSaving(false);
      if (res.ok) {
        Alert.alert('Saved', 'Homework created', [{ text: 'OK', onPress: () => router.back() }]);
      } else {
        Alert.alert('Error', 'Could not create homework');
      }
    } catch (e) {
      setSaving(false);
      Alert.alert('Error', 'Something went wrong');
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => router.back()} />
        <Appbar.Content title="Create Homework" />
      </Appbar.Header>

      <View style={{ padding: 16, gap: 12 }}>
        <Text variant="titleSmall">Class</Text>
        <Menu
          visible={classMenuVisible}
          onDismiss={() => setClassMenuVisible(false)}
          anchor={
            <Button mode="outlined" onPress={() => setClassMenuVisible(true)}>
              {activeClass ? activeClass.name : 'Select class'}
            </Button>
          }
        >
          {classes.map(c => (
            <Menu.Item
              key={c.id}
              onPress={() => { setActiveClass(c); setClassMenuVisible(false); }}
              title={c.name}
            />
          ))}
        </Menu>

        {!!err && <HelperText type="error">{err}</HelperText>}

        <TextInput label="Subject" value={subject} onChangeText={setSubject} />
        <TextInput label="Description" value={description} onChangeText={setDescription} multiline />
        <TextInput label="Due Date (YYYY-MM-DD)" value={dueDate} onChangeText={setDueDate} />

        <Button mode="contained" loading={saving} onPress={onSave}>
          Save Homework
        </Button>
      </View>
    </View>
  );
}
