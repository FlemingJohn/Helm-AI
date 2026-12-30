import { useCallback, useState } from "react";

export const useToggle = (initialValue = false) => {
  const [isOn, setIsOn] = useState(initialValue);

  const toggle = useCallback(() => {
    setIsOn((currentValue) => !currentValue);
  }, []);

  const turnOff = useCallback(() => {
    setIsOn(false);
  }, []);

  return { isOn, toggle, turnOff };
};
