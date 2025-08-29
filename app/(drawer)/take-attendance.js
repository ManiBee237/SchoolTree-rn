import React, { useEffect, useState } from 'react';
import { View, Alert, FlatList } from 'react-native';
import { Text, Button, List, Checkbox, HelperText, Menu } from 'react-native-paper';
import { fetchClassesForTeacher, fetchStudentsByClass, submitAttendance } from '../(tabs)/teacher';

export default function TakeAttendance() {
  const [classes, setClasses] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeClass, setActiveClass] = useState(null);

  const [students, setStudents] = useState([]);
  const [present, setPresent] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState('');

  useEffect(() => {
    (async () => {
      const data = await fetchClassesForTeacher();
      setClasses(data);
      if (data?.[0]) setActiveClass(data[0]);
    })();
  }, []);

  useEffect(() => {
    (async () => {
      if (!activeClass) return;
      const kids = await fetchStudentsByClass(activeClass.id);
      setStudents(kids);
      setPresent({});
    })();
  }, [activeClass]);

  const toggle = (id) => setPresent(p => ({ ...p, [id]: !p[id] }));

  const onSubmit = async () => {
    setErr('');
    if (!activeClass) return setErr('Select a class');
    try {
      setSubmitting(true);
      const res = await submitAttendance({
        classId: activeClass.id,
        date: new Date().toISOString().slice(0, 10),
        marks: present,
      });
      setSubmitting(false);
      if (res.ok) {
        Alert.alert('Success', `Saved ${res.saved} students`);
        setPresent({});
      } else {
        Alert.alert('Error', 'Could not save attendance');
      }
    } catch (e) {
      setSubmitting(false);
      Alert.alert('Error', 'Something went wrong');
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={students}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={{ padding: 16, gap: 8, paddingBottom: 32 }}
        ListHeaderComponent={
          <View style={{ gap: 10 }}>
            <Text variant="titleLarge">Take Attendance</Text>

            <Text variant="titleSmall">Class</Text>
            <Menu
              visible={menuOpen}
              onDismiss={() => setMenuOpen(false)}
              anchor={
                <Button mode="outlined" onPress={() => setMenuOpen(true)}>
                  {activeClass ? activeClass.name : 'Select class'}
                </Button>
              }
            >
              {classes.map(c => (
                <Menu.Item
                  key={c.id}
                  title={c.name}
                  onPress={() => { setActiveClass(c); setMenuOpen(false); }}
                />
              ))}
            </Menu>

            {!!err && <HelperText type="error">{err}</HelperText>}

            <Text variant="titleSmall" style={{ marginTop: 8 }}>Students</Text>
          </View>
        }
        renderItem={({ item }) => (
          <List.Item
            title={item.name}
            right={() => (
              <Checkbox
                status={present[item.id] ? 'checked' : 'unchecked'}
                onPress={() => toggle(item.id)}
              />
            )}
          />
        )}
        ListFooterComponent={
          <Button mode="contained" loading={submitting} onPress={onSubmit}>
            Submit Attendance
          </Button>
        }
        keyboardShouldPersistTaps="handled"
      />
    </View>
  );
}
