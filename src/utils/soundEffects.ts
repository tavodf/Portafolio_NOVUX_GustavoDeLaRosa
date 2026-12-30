/**
 * Motor de Efectos de Sonido desactivado (no-op) por decisión de UX y accesibilidad.
 * Mantiene la interfaz pública para compatibilidad con componentes existentes
 * sin crear AudioContext ni reproducir audio alguno.
 */

class SoundEffectsEngine {
  public isEnabled(): boolean {
    return false;
  }

  public setEnabled(_enabled: boolean) {
    // Intencionalmente desactivado
  }

  public toggle(): boolean {
    return false;
  }

  public playSelect() {}

  public playHover() {}

  public playClick() {}

  public playBack() {}

  public playPowerUp() {}

  public playWarp() {}
}

export const sfx = new SoundEffectsEngine();
