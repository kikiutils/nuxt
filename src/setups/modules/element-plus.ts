import type { ModuleOptions as ElementPlusOptions } from '@element-plus/nuxt';
import { installModule } from '@nuxt/kit';
import type { Nuxt } from '@nuxt/schema';

export async function setup(nuxt: Nuxt) {
    const nuxtOptions = nuxt.options as Omit<Nuxt['options'], 'elementPlus'> & {
        elementPlus?: false | Partial<ElementPlusOptions>;
    };

    if (nuxtOptions.elementPlus === false) return;

    const options: Partial<ElementPlusOptions> = {
        ...nuxtOptions.elementPlus,
        // The dev cache template is never written to disk, so auto-imported Element Plus types resolve to `any`.
        cache: nuxtOptions.elementPlus?.cache ?? false,
        themes: nuxtOptions.elementPlus?.themes ?? ['dark'],
    };

    nuxtOptions.elementPlus = options;
    await installModule('@element-plus/nuxt', {}, nuxt);
}
