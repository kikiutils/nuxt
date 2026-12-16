import type { NuxtOptions } from '@nuxt/schema';

export interface ModuleOptions {
    autoImportUtils?:
      | false
      | {
          '@kikiutils/shared'?:
            | false
            | {
                /**
                 * Call clipboard helpers only on the client.
                 *
                 * @defaultValue true
                 */
                clipboard?: boolean;

                /**
                 * Requires `date-fns`.
                 *
                 * @defaultValue true
                 */
                datetime?: boolean;

                /**
                 * Requires Element Plus types.
                 *
                 * @defaultValue false
                 */
                elementPlus?: boolean;

                /**
                 * Requires `date-fns`.
                 *
                 * @defaultValue true
                 */
                enhancedDate?: boolean;

                /**
                 * @defaultValue true
                 */
                enum?: boolean;

                /**
                 * @defaultValue true
                 */
                general?: boolean;

                /**
                 * Requires `decimal.js`.
                 *
                 * @defaultValue false
                 */
                math?: boolean;

                /**
                 * Requires `decimal.js`.
                 *
                 * @defaultValue false
                 */
                precisionNumber?: boolean;

                /**
                 * @defaultValue true
                 */
                string?: boolean;

                /**
                 * @defaultValue true
                 */
                time?: boolean;

                /**
                 * @defaultValue true
                 */
                url?: boolean;

                /**
                 * @defaultValue true
                 */
                vue?: boolean;

                /**
                 * Call these helpers only on the client.
                 *
                 * @defaultValue true
                 */
                web?: boolean;
            };
      };

    /**
     * Include nested `.ts` files under the selected source directories.
     */
    deepScanAutoImportDirs?:
      | false
      | {
          /**
           * @defaultValue true
           */
          composables?: boolean;

          /**
           * @defaultValue true
           */
          globals?: boolean;

          /**
           * @defaultValue true
           */
          utils?: boolean;
      };

    /**
     * @defaultValue true
     */
    enabled?: boolean;
    enabledModules?:
      | false
      | {
          /**
           * @defaultValue false
           */
          colorMode?: boolean;

          /**
           * @defaultValue false
           */
          elementPlus?: boolean;

          /**
           * @defaultValue false
           */
          icon?: boolean;

          /**
           * Skip duplicate Robots setup when `@nuxtjs/seo` is registered with Nuxt.
           *
           * @defaultValue true
           */
          robots?: boolean;

          /**
           * @defaultValue false
           */
          security?: boolean;

          /**
           * @defaultValue true
           */
          unoCss?: boolean;

          /**
           * @defaultValue true
           */
          unpluginFonts?: boolean;
      };

    enabledPlugins?:
      | false
      | {
          /**
           * @defaultValue true
           */
          preventDragFileDrop?: boolean;
      };

    enabledStyles?:
      | false
      | {
          /**
           * Delay browser autofill color changes to preserve the form's colors.
           *
           * @defaultValue true
           */
          autofillOverride?: boolean;

          /**
           * @defaultValue true
           */
          reboot?: boolean;

          /**
           * Smooth font rendering, disable font synthesis, and hide tap highlights globally.
           *
           * @defaultValue true
           */
          visualPreferences?: boolean;
      };

    /**
     * Set values here to override module presets, which take precedence over native Nuxt settings.
     */
    nuxtConfigOverrides?: {
        devtools?: Partial<NuxtOptions['devtools']>;
        experimental?: Partial<NuxtOptions['experimental']>;
        nitro?: Partial<NuxtOptions['nitro']>;
        typescript?: Partial<NuxtOptions['typescript']>;
        vite?: Partial<NuxtOptions['vite']>;
    };

    /**
     * Set to `false` to keep `~` and `~/*` aliases in the generated app tsconfig.
     *
     * @defaultValue true
     */
    removeTildeTsConfigPaths?: boolean;
}
