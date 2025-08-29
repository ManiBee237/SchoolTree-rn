import React from 'react';
import { Card, Text, ProgressBar, Button } from 'react-native-paper';

export default function FeesWidget() {
  const paid = 0.6;
  return (
    <Card>
      <Card.Title title="Fees" left={() => <Text style={{ marginLeft:12 }}>💳</Text>} />
      <Card.Content style={{ gap:8 }}>
        <Text>Paid: ₹12,000 / ₹20,000</Text>
        <ProgressBar progress={paid} />
        <Button mode="contained" onPress={()=>{}}>Pay Now</Button>
      </Card.Content>
    </Card>
  );
}
