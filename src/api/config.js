// `||`, not `??`: an empty VITE_API_URL in an env file must fall back too.
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
