import { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useUI } from '../state/uiContext';

export default function useScreenTransitions() {
  const navigation = useNavigation();
  const { showLoader, hideLoader } = useUI();

  useEffect(() => {
    const start = navigation.addListener('transitionStart', () => showLoader());
    const end = navigation.addListener('transitionEnd', () => hideLoader());
    const blur = navigation.addListener('blur', () => hideLoader());
    return () => { start(); end(); blur(); };
  }, [navigation, showLoader, hideLoader]);
}
