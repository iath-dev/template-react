/**
 * Environment configuration
 * Centralized access to environment variables
 */

export const env = {
  app: {
    title: import.meta.env.VITE_APP_TITLE || 'My React App',
    env: import.meta.env.VITE_APP_ENV || 'development',
    isDev: import.meta.env.DEV,
    isProd: import.meta.env.PROD,
  },
  api: {
    url: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
    timeout: Number(import.meta.env.VITE_API_TIMEOUT) || 30000,
  },
} as const

// Validate required environment variables
const requiredEnvVars = ['VITE_API_URL'] as const

requiredEnvVars.forEach(varName => {
  if (!import.meta.env[varName]) {
    throw new Error(`Missing required environment variable: ${varName}`)
  }
})
