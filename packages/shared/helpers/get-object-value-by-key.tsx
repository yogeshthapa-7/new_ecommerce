export function getObjectValueByKey<T>(object: T, key: keyof T) {
  return object[key];
}
