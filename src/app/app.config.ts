import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideFormlyCore } from '@ngx-formly/core';
import { withFormlyMaterial } from '@ngx-formly/material';
import { MAT_FORM_FIELD_DEFAULT_OPTIONS } from '@angular/material/form-field';
import { RepeatSection } from './shared/formly-components/types/repeat-section/repeat-section';
import { ButtonSection } from './shared/formly-components/types/button-section/button-section';
import { ConditionalBranches } from './shared/formly-components/types/conditional-branches/conditional-branches';

const MAT_FORM_FIELD_CONFIG = {
  provide: MAT_FORM_FIELD_DEFAULT_OPTIONS,
  useValue: {
    appearance: 'outline',
  },
};
export const appConfig: ApplicationConfig = {
  providers: [
    MAT_FORM_FIELD_CONFIG,
    provideFormlyCore([
      ...withFormlyMaterial(),
      {
        types: [
          {
            name: 'repeat',
            component: RepeatSection,
          },
          {
            name: 'button',
            component: ButtonSection,
          },
          {
            name: 'branching',
            component: ConditionalBranches,
          },
        ],
      },
    ]),
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
  ],
};
