import { defineConfig } from 'sanity';
import { deskTool } from 'sanity/desk';
import type { UserConfig } from 'vite';
import { schemaTypes } from './sanity/schemas';

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'nnd3sb8l';
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

export default defineConfig({
  name: 'community-ai',
  title: 'Community AI',
  projectId,
  dataset,
  plugins: [deskTool()],
  vite: (config: UserConfig) => ({
    ...config,
    server: {
      ...config.server,
      watch: {
        ...config.server?.watch,
        ignored: [
          '**/.next/**',
          '**/node_modules/**',
          '**/outputs/**',
          '**/.git/**',
          '**/package-lock.json'
        ]
      }
    }
  }),
  schema: {
    types: schemaTypes
  }
});
