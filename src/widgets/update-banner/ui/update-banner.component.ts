import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { SwUpdate, VersionReadyEvent } from '@angular/service-worker';
import { filter } from 'rxjs';

/**
 * Aviso "Nova versão disponível" (PWA). O service worker baixa a versão nova em segundo plano; ela só passa a valer
 * depois de recarregar, então o aviso deixa a pessoa escolher o momento (não interrompe o metrônomo ou um quiz).
 * Sem service worker (SSR, desenvolvimento, navegador sem suporte) nunca aparece.
 */
@Component({
  selector: 'app-update-banner',
  templateUrl: './update-banner.component.html',
  styleUrl: './update-banner.component.css'
})
export class UpdateBannerComponent {
  private readonly updates = inject(SwUpdate);

  private readonly ready = toSignal(
    this.updates.versionUpdates.pipe(filter((event): event is VersionReadyEvent => event.type === 'VERSION_READY')),
    { initialValue: null }
  );
  protected readonly visible = computed(() => this.updates.isEnabled && this.ready() !== null);

  protected async reload(): Promise<void> {
    await this.updates.activateUpdate();
    document.location.reload();
  }
}
