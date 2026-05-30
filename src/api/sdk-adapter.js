import axios from 'axios';
import { appParams } from '@/lib/app-params';

const isBrowser = typeof window !== 'undefined';
const ACCESS_TOKEN_KEY = 'app_access_token';

export function createAxiosClient({ baseURL = '', headers = {}, token, interceptResponses = true } = {}) {
  const instance = axios.create({
    baseURL,
    headers: { ...headers }
  });

  const authToken = token || (isBrowser ? localStorage.getItem(ACCESS_TOKEN_KEY) : null);
  if (authToken) {
    instance.defaults.headers.common['Authorization'] = `Bearer ${authToken}`;
  }

  if (interceptResponses) {
    instance.interceptors.response.use(
      (resp) => (resp && resp.data !== undefined ? resp.data : resp),
      (error) => {
        const err = new Error(error.message || 'Request failed');
        err.status = error.response?.status;
        err.data = error.response?.data;
        return Promise.reject(err);
      }
    );
  }

  return instance;
}

function setStoredToken(token) {
  if (!isBrowser) return;
  try { localStorage.setItem(ACCESS_TOKEN_KEY, token); } catch (e) {}
}

export const appClient = {
  auth: {
    me: async () => {
      const client = createAxiosClient({ baseURL: '/api/apps', interceptResponses: true });
      return client.get(`/${appParams.appId}/entities/User/me`);
    },
    isAuthenticated: async () => {
      return Boolean(appParams.token || (isBrowser && localStorage.getItem(ACCESS_TOKEN_KEY)));
    },
    loginViaEmailPassword: async (email, password) => {
      const client = createAxiosClient({ baseURL: '/api/apps' });
      const res = await client.post(`/${appParams.appId}/auth/login`, { email, password });
      if (res?.access_token) setStoredToken(res.access_token);
      return res;
    },
    loginWithProvider: (provider, redirectUrl) => {
      if (isBrowser) {
        const base = appParams.appBaseUrl || '/';
        const target = redirectUrl || window.location.href;
        window.location.href = `${base.replace(/\/$/, '')}/auth/${provider}?from_url=${encodeURIComponent(target)}`;
      }
    },
    register: async (data) => {
      const client = createAxiosClient({ baseURL: '/api/apps' });
      return client.post(`/${appParams.appId}/auth/register`, data);
    },
    verifyOtp: async ({ email, otpCode }) => {
      const client = createAxiosClient({ baseURL: '/api/apps' });
      const res = await client.post(`/${appParams.appId}/auth/verify-otp`, { email, code: otpCode });
      if (res?.access_token) setStoredToken(res.access_token);
      return res;
    },
    setToken: (token) => {
      setStoredToken(token);
    },
    resendOtp: async (email) => {
      const client = createAxiosClient({ baseURL: '/api/apps' });
      return client.post(`/${appParams.appId}/auth/resend-otp`, { email });
    },
    resetPasswordRequest: async (email) => {
      const client = createAxiosClient({ baseURL: '/api/apps' });
      return client.post(`/${appParams.appId}/auth/password-reset-request`, { email });
    },
    resetPassword: async ({ resetToken, newPassword }) => {
      const client = createAxiosClient({ baseURL: '/api/apps' });
      return client.post(`/${appParams.appId}/auth/reset-password`, { resetToken, newPassword });
    },
    updateMe: async (payload) => {
      const client = createAxiosClient({ baseURL: '/api/apps' });
      return client.patch(`/${appParams.appId}/entities/User/me`, payload);
    },
    logout: (redirectUrl) => {
      if (isBrowser) {
        try {
          localStorage.removeItem(ACCESS_TOKEN_KEY);
          localStorage.removeItem('token');
        } catch (e) {}
        if (redirectUrl) {
          window.location.href = redirectUrl;
        }
      }
    },
    redirectToLogin: (returnUrl) => {
      if (isBrowser) {
        const base = appParams.appBaseUrl || '/';
        const loginUrl = `${base.replace(/\/$/, '')}/login`;
        const target = returnUrl || window.location.href;
        window.location.href = `${loginUrl}?from_url=${encodeURIComponent(target)}`;
      }
    }
  },
  entities: new Proxy({}, {
    get(_, entityName) {
      const name = String(entityName);
      return {
        list: async (sort, limit) => {
          const client = createAxiosClient({ baseURL: '/api/apps' });
          const params = {};
          if (sort) params._sort = sort;
          if (limit) params._limit = limit;
          const res = await client.get(`/${appParams.appId}/entities/${name}`, { params });
          return normalizeListResponse(res);
        },
        filter: async (filterObj) => {
          const client = createAxiosClient({ baseURL: '/api/apps' });
          const res = await client.post(`/${appParams.appId}/entities/${name}/filter`, filterObj);
          return normalizeListResponse(res);
        },
        create: async (payload) => {
          const client = createAxiosClient({ baseURL: '/api/apps' });
          return client.post(`/${appParams.appId}/entities/${name}`, payload);
        },
        update: async (id, payload) => {
          const client = createAxiosClient({ baseURL: '/api/apps' });
          return client.patch(`/${appParams.appId}/entities/${name}/${id}`, payload);
        }
      };
    }
  })
};

function normalizeListResponse(res) {
  if (!res) return [];
  if (Array.isArray(res)) return res;
  // common shapes: { data: [...] } or { items: [...] } or { results: [...] }
  if (res.data && Array.isArray(res.data)) return res.data;
  if (res.items && Array.isArray(res.items)) return res.items;
  if (res.results && Array.isArray(res.results)) return res.results;
  // some APIs nest arrays inside data.items
  if (res.data && res.data.items && Array.isArray(res.data.items)) return res.data.items;
  // try to find the first array-valued property
  if (typeof res === 'object') {
    for (const key of Object.keys(res)) {
      if (Array.isArray(res[key])) return res[key];
    }
  }
  return [];
}
