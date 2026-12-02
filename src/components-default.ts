import type { Props as ULinkProps, Emits as ULinkEmits, Slots as ULinkSlots } from './ULink.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    ULink?: UiloComponentDefault<ULinkProps, ULinkEmits, ULinkSlots>;
  }
}
