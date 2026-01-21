import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { appConfig } from './app/app.config';
import { importProvidersFrom, ValueProvider } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';

const APP_VERSION_PROVIDER: ValueProvider = {
  provide: 'APP_VERSION',
  useValue: '1.0.0'
};

bootstrapApplication(App, {
  ...appConfig,
  providers: [
    ...(appConfig.providers || []),
    importProvidersFrom(BrowserModule),
    provideRouter(routes),
    APP_VERSION_PROVIDER
  ]
})
  .catch(err => console.error(err));

function showToast(message: string, type: 'success' | 'error' = 'success', duration = 3000) {
  const container = document.getElementById('toast');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => toast.classList.add('show'), 10);

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => container.removeChild(toast), 300);
  }, duration);
}

(window as any).showToast = showToast;
