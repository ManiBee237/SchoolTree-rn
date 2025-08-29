import React from 'react';
import { Card, List } from 'react-native-paper';

const msgs = [
  { id:1, from:'Class Teacher', text:'PTM on Friday 4 PM' },
  { id:2, from:'Math Teacher', text:'Chapter 5 recap tomorrow' },
];

export default function MessagesWidget() {
  return (
    <Card>
      <Card.Title title="Messages" left={(p)=> <List.Icon {...p} icon="message-text-outline" />} />
      <Card.Content>
        {msgs.map(m => (
          <List.Item
            key={m.id}
            title={m.from}
            description={m.text}
            left={(p)=> <List.Icon {...p} icon="account" />}
          />
        ))}
      </Card.Content>
    </Card>
  );
}
