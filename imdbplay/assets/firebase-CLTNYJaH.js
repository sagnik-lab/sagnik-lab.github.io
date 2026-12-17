import { c as e, i as t, o as n, s as r } from "./index.esm-CcR_rN5G.js";
e(`firebase`, `12.17.0`, `app`);
var i = {
  apiKey: `AIzaSyB-FB-fpeDkV6FEuSlYXyrS-AgTQ3QjwOM`,
  authDomain: `imdbplay.firebaseapp.com`,
  projectId: `imdbplay`,
  storageBucket: `imdbplay.firebasestorage.app`,
  messagingSenderId: `247863916997`,
  appId: `1:247863916997:web:d45f28cdde3a66eb51f3ac`,
  measurementId: `G-LH2958SJH2`,
};
async function a() {
  return i;
}
var o = null,
  s = null;
async function c() {
  if (s) return s;
  try {
    return ((o = n()[0] ?? r(i)), (s = t(o)), s);
  } catch {
    return null;
  }
}
var l = `requests`,
  u = `dmca_reports`,
  d = `support@imdbplay.tech`;
export { a, c as i, l as n, d as r, u as t };
