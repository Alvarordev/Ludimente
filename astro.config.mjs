// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
    experimental: {
        fonts: [{
            provider: fontProviders.google(),
            name: 'Poppins',
            cssVariable: '--font-poppins',
            weights: ['400', '500', '600', '700', '800'],
        }]
    }
});
