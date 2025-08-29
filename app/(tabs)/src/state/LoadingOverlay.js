import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { Portal, Modal } from 'react-native-paper';

export default function LoadingOverlay({ visible }) {
  return (
    <Portal>
      <Modal visible={visible} dismissable={false} contentContainerStyle={{
        alignSelf: 'center',
        backgroundColor: 'white',
        padding: 18,
        borderRadius: 12,
        minWidth: 100,
        alignItems: 'center'
      }}>
        <ActivityIndicator size="large" />
      </Modal>
    </Portal>
  );
}
