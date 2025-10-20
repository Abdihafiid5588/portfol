export function useRafThrottle(fn) {
  let raf = null;
  let lastArgs;
  const throttled = (...args) => {
    lastArgs = args;
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = null;
      fn(...lastArgs);
    });
  };
  throttled.cancel = () => raf && cancelAnimationFrame(raf);
  return throttled;
}
