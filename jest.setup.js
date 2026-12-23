jest.mock('react-native-mmkv', () => {
  const store = new Map();
  return {
    createMMKV: () => ({
      set: (k, v) => store.set(k, v),
      getString: (k) => store.get(k),
      getNumber: (k) => store.get(k),
      getBoolean: (k) => store.get(k),
      delete: (k) => store.delete(k),
      contains: (k) => store.has(k),
      clearAll: () => store.clear(),
      getAllKeys: () => Array.from(store.keys()),
    }),
    MMKV: class {
      set() {}
      getString() {}
      getNumber() {}
      getBoolean() {}
      delete() {}
      contains() { return false; }
      clearAll() {}
      getAllKeys() { return []; }
    },
  };
});


process.env.EXPO_PUBLIC_BASE_URL='https://buoy-v41b.onrender.com'
process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID='322686807257-6dgqukhtomj07qcod4nsb9jtth4d99eo.apps.googleusercontent.com'
process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID='322686807257-hcltts7kvgorgtevdqu1kp2pnf7tip11.apps.googleusercontent.com'
process.env.EXPO_PUBLIC_GOOGLE_REDIRECT_URI='com.googleusercontent.apps.322686807257-6dgqukhtomj07qcod4nsb9jtth4d99eo:/'
process.env.EXPO_PUBLIC_INSTAGRAM_APP_ID='944277328583679'
process.env.EXPO_PUBLIC_INSTAGRAM_REDIRECT_URI='https://buoy-v41b.onrender.com/auth/instagram/callback'

jest.mock('@react-native-community/netinfo', () =>
  require('@react-native-community/netinfo/jest/netinfo-mock.js')
);


global.fetch = jest.fn(() =>
  Promise.resolve(new Response(JSON.stringify([]), { status: 200 }))
);

jest.mock('react-native-gifted-charts', () => ({
  BarChart: () => null,
  PieChart: () => null,
}));