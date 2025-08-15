import { CanDeactivateFn } from '@angular/router';

export interface DirtyAware {
  hasPendingChanges(): boolean;
}

export const canDeactivatePending: CanDeactivateFn<DirtyAware> = (component) => {
  if (component?.hasPendingChanges()) {
    return confirm('Hay cambios sin guardar. ¿Seguro que deseas salir?');
  }
  return true;
};
