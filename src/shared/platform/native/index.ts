// Capa de plataforma para la app nativa con Capacitor (W-149.6). Las herramientas usan esto y no cambian.
export { isNative, nativePlatform, nativePlugin, platformFeatures, type NativeName, type PlatformFeatures } from './platform'
export { canSaveNatively, saveNative, toBase64, type FilesystemPlugin, type NativeDeps, type SaveResult, type SharePlugin } from './nativeSave'
export { saveFile } from './save'
