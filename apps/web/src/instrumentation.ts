// Runs once when the server starts; importing env checks it before any request.
export async function register(): Promise<void> {
  await import('@/env.ts');
}
