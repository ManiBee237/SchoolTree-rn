import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from '../state/authContext';
import { useUI } from '../state/uiContext';

let api;
// pick ONE that fits your setup:
// const DEV_BASE = "http://10.0.2.2:3000";          // Android emulator
// const DEV_BASE = "http://localhost:3000";      // iOS simulator (not Android)
const DEV_BASE = "http://192.168.1.42:3000";  // Physical device (same Wi‑Fi; replace with YOUR PC's IP)

api = axios.create({ baseURL: DEV_BASE + "/api", timeout: 20000 });


export function useApi() {
  const { accessToken, refreshToken, setTokens, logout } = useAuth();
  const { showLoader, hideLoader } = useUI();

  if (!api) {
    api = axios.create({
      baseURL: 'https://YOUR-API-URL/api', // ⬅️ set your Node API
      timeout: 15000,
    });

    // show/hide loader around requests
    api.interceptors.request.use(async (config) => {
      showLoader();
      // attach token from storage (freshest)
      const a = await AsyncStorage.getItem('accessToken');
      if (a) config.headers.Authorization = `Bearer ${a}`;
      return config;
    });

    api.interceptors.response.use(
      (res) => { hideLoader(); return res; },
      async (err) => {
        hideLoader();
        const original = err.config;

        // If you implemented /auth/refresh on backend, enable this block.
        if (err?.response?.status === 401 && !original?._retry) {
          original._retry = true;
          try {
            const r = await AsyncStorage.getItem('refreshToken');
            if (!r) throw new Error('No refresh token');

            const { data } = await api.post('/auth/refresh', { refreshToken: r });
            const newAccess = data?.tokens?.accessToken;
            const newRefresh = data?.tokens?.refreshToken ?? r;

            await setTokens({ access: newAccess, refresh: newRefresh });
            original.headers.Authorization = `Bearer ${newAccess}`;
            return api(original);
          } catch (e) {
            await AsyncStorage.multiRemove(['accessToken','refreshToken','user']);
            logout();
          }
        }

        // No refresh? Just logout on 401.
        if (err?.response?.status === 401) logout();

        return Promise.reject(err);
      }
    );
  }

  // set header for future calls in this render
  if (accessToken) {
    api.defaults.headers.common.Authorization = `Bearer ${accessToken}`;
  } else {
    delete api.defaults.headers.common.Authorization;
  }

  return api;
}
