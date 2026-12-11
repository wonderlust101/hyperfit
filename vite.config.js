import { defineConfig } from 'vitest/config';
import path from 'path';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
    css: {
        preprocessorOptions: {
            scss: {
                api: 'modern-compiler',
                additionalData: '@use "/src/assets/styles/abstract/_index.scss" as *;',
            },
        },
    },
    resolve: {
        alias: {
            '@': path.resolve(__dirname, 'src'),
        },
    },
    test: {
        projects: [
            {
                extends: true,
                test: {
                    name: 'web',
                    environment: 'jsdom',
                    include: ['src/**/*.test.{js,jsx}'],
                    setupFiles: ['src/test/setup.js'],
                },
            },
            {
                extends: true,
                test: {
                    name: 'server',
                    environment: 'node',
                    // The first run downloads mongod inside beforeAll, which overruns the 10 s default.
                    hookTimeout: 60_000,
                    testTimeout: 60_000,
                    include: ['server/**/*.test.js'],
                },
            },
        ],
    },
});
