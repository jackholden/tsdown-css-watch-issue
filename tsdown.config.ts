import { defineConfig } from 'tsdown';
import { browserslistToTargets } from 'lightningcss';
import browserlist from 'browserslist';

export default defineConfig({
    entry: ['src/components/**/*.ts'],
    format: 'es',
    dts: true,
    minify: false,
    platform: 'browser',
    css: {
        lightningcss: {
            targets: browserslistToTargets(browserlist("baseline newly available")),
            drafts: {
                customMedia: true,
            },
        },
    },
});