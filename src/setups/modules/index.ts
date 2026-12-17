import { hasNuxtModule } from '@nuxt/kit';
import type { Nuxt } from '@nuxt/schema';

import type { ModuleOptions } from '../../types/options';

// Setups keep options in nuxt.options[configKey] and pass `{}` inline: installModule defu-merges inline options with that key, so passing the same object duplicates its arrays.
export async function setupModules(options: ModuleOptions, nuxt: Nuxt) {
    if (!options.enabledModules) return;
    if (options.enabledModules.colorMode) await (await import('./nuxtjs-color-mode')).setup(nuxt);
    if (options.enabledModules.elementPlus) await (await import('./element-plus')).setup(nuxt);
    if (options.enabledModules.icon) await (await import('./nuxt-icon')).setup(nuxt);
    if (options.enabledModules.robots && !hasNuxtModule('@nuxtjs/seo', nuxt)) await (await import('./nuxtjs-robots')).setup(nuxt);
    if (options.enabledModules.security) await (await import('./nuxt-security')).setup(nuxt);
    if (options.enabledModules.unoCss) await (await import('./unocss')).setup(nuxt);
    if (options.enabledModules.unpluginFonts) await (await import('./unplugin-fonts')).setup(nuxt);
}
