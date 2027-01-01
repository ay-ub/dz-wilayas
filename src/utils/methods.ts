/**
 * Returns a frozen copy of `record` with `methods` added as
 * non-enumerable properties, so they are left out of `JSON.stringify`,
 * `Object.keys` and object spread, and still work when destructured.
 * @internal
 */
export function withMethods<T extends object, M extends object>(
  record: T,
  methods: M,
): T & M {
  const result = { ...record } as T & M;
  for (const [key, value] of Object.entries(methods)) {
    Object.defineProperty(result, key, {
      value,
      enumerable: false,
      writable: false,
      configurable: false,
    });
  }
  return Object.freeze(result);
}
