import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideClientHydration } from '@angular/platform-browser';
import { importProvidersFrom } from '@angular/core'; // Importa para adicionar módulos
import { HttpClientModule, provideHttpClient, withFetch } from '@angular/common/http'; // Importa o HttpClientModule

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideClientHydration(),
    provideHttpClient(withFetch()), // Adiciona HttpClient com Fetch
    importProvidersFrom(HttpClientModule) // Adiciona HttpClientModule para disponibilizar HttpClient
  ]
};

