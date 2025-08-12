function a(t) {
  const e = new Int16Array(t.length);
  for (let n = 0; n < t.length; n++) {
    const o = Math.max(-1, Math.min(1, t[n]));
    e[n] = o * 32767;
  }
  return e;
}
export {
  a as float32ToInt16PCM
};
