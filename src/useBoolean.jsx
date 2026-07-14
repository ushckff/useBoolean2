import { useState, useCallback } from "react";

export const useBoolean = (init = false) => {
  const [state, setState] = useState(init);
  const setTrue = useCallback(() => {
    setState(true);
  }, []);

  const setFalse = useCallback(() => {
    setState(false);
  }, []);

  return {
    state,
    setTrue,
    setFalse,
  };
};
