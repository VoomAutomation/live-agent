import { useState as a, useEffect as c } from "react";
function S(t, o) {
  const [e, s] = a(() => {
    try {
      const r = window.localStorage.getItem(t);
      return r ? JSON.parse(r) : o;
    } catch (r) {
      return console.error(`Error reading localStorage key "${t}":`, r), o;
    }
  });
  return c(() => {
    try {
      window.localStorage.setItem(t, JSON.stringify(e));
    } catch (r) {
      console.error(`Error setting localStorage key "${t}":`, r);
    }
  }, [t, e]), [e, s];
}
export {
  S as usePersistedState
};
