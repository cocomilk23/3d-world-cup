import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Globe from 'react-globe.gl';
import { AmbientLight, Color, DirectionalLight } from 'three';
import { chooseParticipantForIso, getParticipantsForIso } from '../data/participants';
import { countryFeatures, getCountryCentroidFallback } from '../data/world';
import { useElementSize } from '../lib/useElementSize';
import type { CountryFeature, GroupId, RingMarker, SelectedCountry, TournamentTeam } from '../types/geography';

interface GlobeStageProps {
  focusedGroup: GroupId | null;
  selected: SelectedCountry | null;
  autoRotate: boolean;
  resetSignal: number;
  onSelect: (selection: SelectedCountry | null) => void;
  onHoverName: (name: string) => void;
  onFeatureCount: (count: number) => void;
}

function htmlEscape(value: string): string {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    };
    return entities[char];
  });
}

function getCandidate(feature: CountryFeature, focusedGroup: GroupId | null): TournamentTeam | null {
  return chooseParticipantForIso(feature.properties.isoA3, focusedGroup);
}

function isInFocusedGroup(feature: CountryFeature, focusedGroup: GroupId | null): boolean {
  if (!focusedGroup) return true;
  return getParticipantsForIso(feature.properties.isoA3).some((team) => team.group === focusedGroup);
}

function createSelection(feature: CountryFeature, focusedGroup: GroupId | null): SelectedCountry | null {
  const team = getCandidate(feature, focusedGroup);
  if (!team) return null;
  return {
    feature,
    team,
    relatedTeams: getParticipantsForIso(feature.properties.isoA3)
  };
}

function tooltipFor(feature: CountryFeature, focusedGroup: GroupId | null): string {
  const team = getCandidate(feature, focusedGroup);
  const name = team?.cnName ?? feature.properties.chineseName;
  const status = team ? `${team.group} 组 / FIFA ${team.fifaCode}` : '非参赛国家';

  return `
    <div class="globe-tooltip">
      <strong>${htmlEscape(name)}</strong>
      <span>${htmlEscape(status)}</span>
    </div>
  `;
}

export const GlobeStage = memo(function GlobeStage({
  focusedGroup,
  selected,
  autoRotate,
  resetSignal,
  onSelect,
  onHoverName,
  onFeatureCount
}: GlobeStageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const globeRef = useRef<any>(null);
  const hasSetInitialView = useRef(false);
  const size = useElementSize(containerRef);
  const [isReady, setIsReady] = useState(false);
  const countries = countryFeatures;
  const globeWidth = Math.max(Math.round(size.width || 960), 360);
  const globeHeight = Math.max(Math.round(size.height || 720), 360);

  useEffect(() => {
    onFeatureCount(countries.length);
  }, [countries.length, onFeatureCount]);

  const selectedIso = selected?.team.isoA3 ?? '';
  const selectedRing = useMemo<RingMarker[]>(() => {
    if (!selected) return [];
    const latlng = getCountryCentroidFallback(selected.team.isoA3);
    if (!latlng) return [];
    const [lat, lng] = latlng;
    return [{ lat, lng, teamId: selected.team.id }];
  }, [selected]);

  useEffect(() => {
    const globe = globeRef.current;
    if (!globe) return;

    const controls = globe.controls?.();
    if (controls) {
      controls.enableZoom = true;
      controls.enablePan = false;
      controls.autoRotate = autoRotate;
      controls.autoRotateSpeed = 0.36;
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.minDistance = 145;
      controls.maxDistance = 520;
    }

    const material = globe.globeMaterial?.();
    if (material) {
      material.color = new Color('#071729');
      material.emissive = new Color('#02101f');
      material.emissiveIntensity = 0.36;
      material.shininess = 3;
    }

    const scene = globe.scene?.();
    if (scene && !scene.userData.worldCupLighting) {
      const ambient = new AmbientLight('#7da9db', 1.18);
      const keyLight = new DirectionalLight('#ead18a', 1.42);
      keyLight.position.set(-120, 160, 180);
      const rimLight = new DirectionalLight('#4c86c8', 0.78);
      rimLight.position.set(160, -70, -120);
      scene.add(ambient);
      scene.add(keyLight);
      scene.add(rimLight);
      scene.userData.worldCupLighting = true;
    }
  }, [autoRotate, isReady]);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsReady(true), 1600);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!selected || !globeRef.current) return;
    const latlng = getCountryCentroidFallback(selected.team.isoA3);
    if (!latlng) return;
    const [lat, lng] = latlng;
    globeRef.current.pointOfView({ lat, lng, altitude: 1.42 }, 900);
  }, [selected]);

  const resetView = useCallback(() => {
    globeRef.current?.pointOfView({ lat: 27, lng: -92, altitude: 1.48 }, 900);
  }, []);

  useEffect(() => {
    resetView();
  }, [resetSignal, resetView]);

  const handleGlobeReady = useCallback(() => {
    setIsReady(true);
    if (!hasSetInitialView.current) {
      hasSetInitialView.current = true;
      window.setTimeout(resetView, 80);
    }
  }, [resetView]);

  const handleHover = useCallback(
    (feature: CountryFeature | null) => {
      if (!feature) {
        document.body.style.cursor = '';
        onHoverName('');
        return;
      }

      const team = getCandidate(feature, focusedGroup);
      document.body.style.cursor = team ? 'pointer' : 'grab';
      onHoverName(team?.cnName ?? feature.properties.chineseName);
    },
    [focusedGroup, onHoverName]
  );

  const handleClick = useCallback(
    (feature: CountryFeature) => {
      const selection = createSelection(feature, focusedGroup);
      if (selection) onSelect(selection);
    },
    [focusedGroup, onSelect]
  );

  const polygonCapColor = useCallback(
    (feature: object) => {
      const country = feature as CountryFeature;
      const candidate = getCandidate(country, focusedGroup);
      if (!candidate) return 'rgba(116, 135, 166, 0.02)';

      const selectedCountry = country.properties.isoA3 === selectedIso;
      const focused = isInFocusedGroup(country, focusedGroup);
      if (selectedCountry) return 'rgba(236, 194, 93, 0.82)';
      if (focused) return 'rgba(212, 169, 78, 0.55)';
      return 'rgba(212, 169, 78, 0.18)';
    },
    [focusedGroup, selectedIso]
  );

  const polygonSideColor = useCallback(
    (feature: object) => {
      const country = feature as CountryFeature;
      const candidate = getCandidate(country, focusedGroup);
      if (!candidate) return 'rgba(44, 71, 108, 0.05)';
      return country.properties.isoA3 === selectedIso ? 'rgba(236, 194, 93, 0.24)' : 'rgba(198, 153, 64, 0.12)';
    },
    [focusedGroup, selectedIso]
  );

  const polygonStrokeColor = useCallback(
    (feature: object) => {
      const country = feature as CountryFeature;
      const candidate = getCandidate(country, focusedGroup);
      if (!candidate) return 'rgba(204, 218, 238, 0.22)';
      return country.properties.isoA3 === selectedIso ? 'rgba(248, 220, 143, 0.95)' : 'rgba(220, 181, 91, 0.68)';
    },
    [focusedGroup, selectedIso]
  );

  const polygonAltitude = useCallback(
    (feature: object) => {
      const country = feature as CountryFeature;
      const candidate = getCandidate(country, focusedGroup);
      if (!candidate) return 0.002;
      if (country.properties.isoA3 === selectedIso) return 0.032;
      return isInFocusedGroup(country, focusedGroup) ? 0.014 : 0.008;
    },
    [focusedGroup, selectedIso]
  );

  if (countries.length === 0) {
    return (
      <section className="error-state" aria-live="polite">
        <p className="eyebrow">数据错误</p>
        <h2>没有读取到国家边界</h2>
        <p>请确认 world-atlas 已安装，countries-110m.json 可以被 Vite 导入。</p>
      </section>
    );
  }

  return (
    <section className="globe-stage" aria-label="世界杯 3D 地球">
      {!isReady && (
        <div className="globe-loading" aria-live="polite">
          <span />
          <p>加载国家边界</p>
        </div>
      )}

      <div className="globe-shell" ref={containerRef}>
        <Globe
          ref={globeRef}
          width={globeWidth}
          height={globeHeight}
          backgroundColor="rgba(0,0,0,0)"
          globeImageUrl="/textures/deep-ocean.svg"
          polygonsData={countries}
          polygonCapColor={polygonCapColor}
          polygonSideColor={polygonSideColor}
          polygonStrokeColor={polygonStrokeColor}
          polygonAltitude={polygonAltitude}
          polygonLabel={(feature) => tooltipFor(feature as CountryFeature, focusedGroup)}
          polygonsTransitionDuration={220}
          onPolygonHover={(feature) => handleHover((feature as CountryFeature | null) ?? null)}
          onPolygonClick={(feature) => handleClick(feature as CountryFeature)}
          ringsData={selectedRing}
          ringLat={(ring) => (ring as RingMarker).lat}
          ringLng={(ring) => (ring as RingMarker).lng}
          ringColor={() => ['rgba(236, 194, 93, 0.72)', 'rgba(236, 194, 93, 0.06)']}
          ringMaxRadius={7.2}
          ringPropagationSpeed={1.68}
          ringRepeatPeriod={900}
          atmosphereColor="#6e9fdf"
          atmosphereAltitude={0.15}
          showAtmosphere
          onGlobeReady={handleGlobeReady}
        />
      </div>
    </section>
  );
});
