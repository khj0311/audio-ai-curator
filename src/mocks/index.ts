export async function enableMocking() {
  if (import.meta.env.VITE_APP_MSW !== 'true') return;

  const { worker } = await import('./browser');
  return worker.start({ onUnhandledRequest: 'bypass' });
}
