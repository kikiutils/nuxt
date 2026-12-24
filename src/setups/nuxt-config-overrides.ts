import type {
    Nuxt,
    NuxtOptions,
} from '@nuxt/schema';
import { defu } from 'defu';

import type { ModuleOptions } from '../types/options';

type DevtoolsOptions = Exclude<NuxtOptions['devtools'], boolean>;

export function setupNuxtConfigOverrides(options: ModuleOptions, nuxt: Nuxt) {
    const overrides = options.nuxtConfigOverrides;

    if (overrides?.devtools !== undefined) {
        nuxt.options.devtools = typeof overrides.devtools === 'boolean'
            ? overrides.devtools
            : defu<DevtoolsOptions, Array<Partial<DevtoolsOptions>>>(
                overrides.devtools,
                typeof nuxt.options.devtools === 'boolean'
                    ? { enabled: nuxt.options.devtools }
                    : nuxt.options.devtools,
            );
    }

    Object.assign(
        nuxt.options.experimental,
        defu<NuxtOptions['experimental'], Array<Partial<NuxtOptions['experimental']>>>(
            overrides?.experimental,
            {
                asyncContext: true,
                // Keep resolveComponent() in compiled output; @element-plus/nuxt scans it for styles (element-plus/element-plus-nuxt#188)
                compilerComponentResolution: false,
                extractSerializablePageMeta: true,
                watcher: 'builder',
            },
            nuxt.options.experimental,
        ),
    );

    // Merge before nitro: nitro.typescript.tsConfig shares storage with typescript.serverTsConfig, so nitro overrides must apply last.
    const compilerOverrides = overrides?.typescript?.tsConfig?.compilerOptions;
    const typescriptConfig = defu<NuxtOptions['typescript'], Array<Partial<NuxtOptions['typescript']>>>(
        overrides?.typescript,
        {
            nodeTsConfig: {
                compilerOptions: {
                    noUncheckedSideEffectImports:
                        compilerOverrides?.noUncheckedSideEffectImports ?? true,
                },
            },
            serverTsConfig: { compilerOptions: { noImplicitOverride: compilerOverrides?.noImplicitOverride ?? true } },
            sharedTsConfig: { compilerOptions: { noUncheckedSideEffectImports: compilerOverrides?.noUncheckedSideEffectImports ?? true } },
            tsConfig: {
                compilerOptions: {
                    noImplicitOverride: true,
                    noUncheckedIndexedAccess: true,
                    noUncheckedSideEffectImports: true,
                    noUnusedLocals: true,
                    noUnusedParameters: true,
                },
                vueCompilerOptions: {
                    checkUnknownComponents: true,
                    strictCssModules: true,
                    strictVModel: true,
                },
            },
        },
        nuxt.options.typescript,
    );

    Object.assign(nuxt.options.typescript, typescriptConfig);

    const nitroConfig = defu(
        overrides?.nitro,
        {
            compressPublicAssets: !nuxt.options.dev,
            minify: !nuxt.options.dev,
        },
        nuxt.options.nitro,
    );

    // Preserve Nuxt's linked nitro.typescript.tsConfig / typescript.serverTsConfig accessors.
    if (nuxt.options.nitro.typescript && nitroConfig.typescript) {
        Object.assign(nuxt.options.nitro.typescript, nitroConfig.typescript);
        nitroConfig.typescript = nuxt.options.nitro.typescript;
    }

    Object.assign(nuxt.options.nitro, nitroConfig);

    nuxt.options.vite = defu(
        overrides?.vite,
        { build: { assetsInlineLimit: 0 } },
        nuxt.options.vite,
    );
}
