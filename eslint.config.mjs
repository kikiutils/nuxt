import { antfu } from '@antfu/eslint-config';
import { createBaseConfigs } from '@kikiutils/eslint-config/base';
import { createStyleFilesConfigs } from '@kikiutils/eslint-config/style';
import { createVueConfig } from '@kikiutils/eslint-config/vue';

export default antfu(
    {
        formatters: { css: true },
        type: 'lib',
        typescript: true,
        vue: true,
    },
    createBaseConfigs(),
    createStyleFilesConfigs(),
    createVueConfig(),
    {
        rules: {
            'node/no-unpublished-import': 'error',
            'ts/explicit-function-return-type': 'off',
        },
    },
    {
        files: ['**/*.ts'],
        ignores: ['**/*.config.?([cm])ts'],
        rules: {
            // Install optional modules in setup so they see the Nuxt config overrides.
            'ts/no-deprecated': [
                'error',
                {
                    allow: [
                        {
                            from: 'package',
                            name: 'installModule',
                            package: '@nuxt/kit',
                        },
                    ],
                },
            ],
        },
    },
);
