// stand-in for Node's 'module' package (7z-wasm only uses it when running in Node, never in the browser)
export const createRequire = () => () => ({});
