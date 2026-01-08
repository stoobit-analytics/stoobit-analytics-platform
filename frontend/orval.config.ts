// orval.config.ts
// @ts-ignore
import { defineConfig } from 'orval';

export default defineConfig({
    analyticsApi: {
        input: '../backend/openapi.yaml',
        output: {
            target: './src/api/generated.ts',
            client: 'react-query',
            baseUrl: "http://localhost:3456", // <- Backend URL
            override: {
                mutator: {
                    path: './src/api/mutator/custom-instance.ts',
                    name: 'customInstance',
                },
            },
        },
    },
});



// To regenerate apis, run:
// $ npx orval