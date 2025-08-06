import { App } from './app/app';
import { appConfig } from './app/app.config';
import { createApplication } from '@angular/platform-browser';
import { createCustomElement } from '@angular/elements';

// Create the Angular application and define the web component
createApplication(appConfig)
  .then(appRef => {
    const injector = appRef.injector;

    // Create the custom element
    const customElement = createCustomElement(App, { injector });

    // Define the custom element if not already defined
    if (!customElements.get('wc-bounded-context-template')) {
      customElements.define('wc-bounded-context-template', customElement);
      console.log('Custom element "wc-bounded-context-template" registered successfully');
    }
  })
  .catch(err => console.error('Error creating web component:', err));
