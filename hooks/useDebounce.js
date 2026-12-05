import { useEffect, useState } from "react";

// Waits until the value has stopped changing for `delay` ms
// before returning it. Used by the search box so the API is
// not called on every keystroke.
export default function useDebounce(value, delay) {
  var [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(
    function () {
      var timer = setTimeout(function () {
        setDebouncedValue(value);
      }, delay);

      return function () {
        clearTimeout(timer);
      };
    },
    [value, delay]
  );

  return debouncedValue;
}
