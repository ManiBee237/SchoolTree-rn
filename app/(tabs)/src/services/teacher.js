import { useApi } from '../api/client';

export function useTeacherApi() {
  const api = useApi();

  return {
    fetchClassesForTeacher: async () => {
      const { data } = await api.get('/teacher/classes');
      return data?.data || [];
    },
    fetchStudentsByClass: async (classId) => {
      const { data } = await api.get(`/teacher/classes/${classId}/students`);
      return data?.data || [];
    },
    submitAttendance: async ({ classId, date, marks }) => {
      const { data } = await api.post('/teacher/attendance', { classId, date, marks });
      return data;
    },
    createHomework: async ({ classId, subject, description, dueDate }) => {
      const { data } = await api.post('/teacher/homework', { classId, subject, description, dueDate });
      return data;
    }
  };
}
