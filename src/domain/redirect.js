// Після входу повертаємо користувача лише на внутрішню адресу сайту (захист від open redirect).
export function safeRedirectPath(path, fallback = '/') {
  if (typeof path !== 'string') return fallback;
  if (!path.startsWith('/') || path.startsWith('//') || path.includes('\\')) return fallback;
  return path;
}
