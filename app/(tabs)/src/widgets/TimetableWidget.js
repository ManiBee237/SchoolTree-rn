import React from 'react';
import { Card, DataTable, Text } from 'react-native-paper';

const rows = [
  { day:'1st',  subject:'Math' },
  { day:'2nd',  subject:'Science' },
  { day:'3rd',  subject:'English' },
];

export default function TimetableWidget() {
  return (
    <Card>
      <Card.Title title="Today’s Timetable" left={() => <Text style={{ marginLeft:12 }}>🗓️</Text>} />
      <Card.Content>
        <DataTable>
          <DataTable.Header>
            <DataTable.Title>Session</DataTable.Title>
            {/* <DataTable.Title numeric>Period</DataTable.Title> */}
            <DataTable.Title>Subject</DataTable.Title>
          </DataTable.Header>
          {rows.map((r, i) => (
            <DataTable.Row key={i}>
              <DataTable.Cell>{r.day}</DataTable.Cell>
              {/* <DataTable.Cell numeric>{r.period}</DataTable.Cell> */}
              <DataTable.Cell>{r.subject}</DataTable.Cell>
            </DataTable.Row>
          ))}
        </DataTable>
      </Card.Content>
    </Card>
  );
}
