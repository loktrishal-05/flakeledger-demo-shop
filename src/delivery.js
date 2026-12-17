export function dispatchDate(instant) {
  return new Date(instant).toISOString().slice(0, 10);
}
