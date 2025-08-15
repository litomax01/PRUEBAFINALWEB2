import { CanDeactivateFn } from '@angular/router';
export interface DirtyAware { hasPendingChanges(): boolean; }
export const canDeactivatePending: CanDeactivateFn<DirtyAware> = (cmp) =>
  cmp?.hasPendingChanges() ? confirm('Hay cambios sin guardar. ¿Salir?') : true;
