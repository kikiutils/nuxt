import { addImportsDir } from '@nuxt/kit';
import type { Nuxt } from '@nuxt/schema';

import type { ModuleOptions } from '../types/options';

export function setupDeepScanAutoImportDirs(options: ModuleOptions, nuxt: Nuxt) {
    if (!options.deepScanAutoImportDirs) return;

    if (options.deepScanAutoImportDirs.composables) addImportsDir(`${nuxt.options.srcDir}/composables/**/*.ts`);
    // Nuxt's dev watcher refreshes auto-imports only for changes under a registered plain directory, not a glob; composables and utils are registered by Nuxt itself.
    if (options.deepScanAutoImportDirs.globals) {
        addImportsDir([
            `${nuxt.options.srcDir}/globals`,
            `${nuxt.options.srcDir}/globals/**/*.ts`,
        ]);
    }

    if (options.deepScanAutoImportDirs.utils) addImportsDir(`${nuxt.options.srcDir}/utils/**/*.ts`);
}
