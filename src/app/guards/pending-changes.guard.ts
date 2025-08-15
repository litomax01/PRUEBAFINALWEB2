import { CanDeactivateFn } from '@angular/router';

export interface DirtyAware {
  hasUnsavedChanges(): boolean;
}

export const canDeactivatePending: CanDeactivateFn<DirtyAware> = (component) => {
  if (component?.hasUnsavedChanges?.()) {
    return confirm('Tienes cambios sin guardar. ¿Seguro que deseas salir?');
  }
  return true;
};
