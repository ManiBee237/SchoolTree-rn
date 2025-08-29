// Replace with real axios calls later
export async function fetchClassesForTeacher() {
  return [{ id: 1, name: '8A' }, { id: 2, name: '8B' }];
}

export async function fetchStudentsByClass(classId) {
  const map = {
    1: [{ id: 101, name: 'Aarav' }, { id: 102, name: 'Diya' }, { id: 103, name: 'Ishaan' }],
    2: [{ id: 201, name: 'Meera' }, { id: 202, name: 'Kabir' }],
  };
  return map[classId] || [];
}

export async function submitAttendance({ classId, date, marks }) {
  // marks = { [studentId]: true/false }
  return { ok: true, saved: Object.keys(marks).length };
}

export async function createHomework({ classId, subject, description, dueDate }) {
  return { ok: true, id: Date.now() };
}
