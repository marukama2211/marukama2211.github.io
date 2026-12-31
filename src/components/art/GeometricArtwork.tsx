import type { ArtworkId } from '../../data/articles';
import { OpticsCameraObscuraArt } from './OpticsCameraObscuraArt';
import { OpticsLeafShutterArt } from './OpticsLeafShutterArt';
import { MacroIdealCityArt } from './MacroIdealCityArt';
import { TelemetryPolyhedronArt } from './TelemetryPolyhedronArt';
import { CraftAcousticHarmonyArt } from './CraftAcousticHarmonyArt';

interface GeometricArtworkProps {
  readonly artId: ArtworkId;
  readonly className?: string;
  readonly interactive?: boolean;
  readonly ariaLabel?: string;
}

export function GeometricArtwork({
  artId,
  className = 'w-full h-full',
  interactive = true,
  ariaLabel,
}: GeometricArtworkProps) {
  switch (artId) {
    case 'optics-camera-obscura':
      return (
        <OpticsCameraObscuraArt
          className={className}
          interactive={interactive}
          ariaLabel={ariaLabel}
        />
      );
    case 'optics-leaf-shutter':
      return <OpticsLeafShutterArt className={className} />;
    case 'macro-ideal-city':
      return <MacroIdealCityArt className={className} />;
    case 'telemetry-polyhedron':
      return <TelemetryPolyhedronArt className={className} />;
    case 'craft-acoustic-harmony':
      return <CraftAcousticHarmonyArt className={className} />;
  }
}
