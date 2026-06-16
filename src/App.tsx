import { lazy, Suspense, useCallback, useMemo, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { InfoPanel } from './components/InfoPanel';
import { PARTICIPANT_COUNT } from './data/participants';
import type { SelectedCountry } from './types/geography';

const GlobeStage = lazy(() => import('./components/GlobeStage').then((module) => ({ default: module.GlobeStage })));

function App() {
  const [selected, setSelected] = useState<SelectedCountry | null>(null);
  const [hoveredName, setHoveredName] = useState('');
  const [autoRotate, setAutoRotate] = useState(true);
  const [featureCount, setFeatureCount] = useState<number | null>(null);
  const [resetSignal, setResetSignal] = useState(0);

  const handleResetView = useCallback(() => {
    setSelected(null);
    setAutoRotate(true);
    setResetSignal((value) => value + 1);
  }, []);

  const statusCopy = useMemo(() => {
    if (featureCount === null) {
      return `正在加载真实国家边界，${PARTICIPANT_COUNT} 支参赛队等待高亮。`;
    }

    return `${featureCount} 个边界要素已装载，${PARTICIPANT_COUNT} 支参赛队以金色显示。`;
  }, [featureCount]);

  return (
    <main className="immersive-shell">
      <div className="stadium-backdrop" aria-hidden="true" />
      <div className="stadium-lightbank" aria-hidden="true" />
      <div className="stadium-field" aria-hidden="true" />
      <div className="stage-atmosphere" aria-hidden="true" />
      <div className="stage-stars" aria-hidden="true" />
      <div className="stage-vignette" aria-hidden="true" />

      <header className="mission-bar" aria-label="世界杯 3D 地球状态">
        <span className="eyebrow">FIFA WORLD CUP 2026 / 3D ATLAS</span>
        <h1>世界杯 3D 地球</h1>
        <p>{statusCopy}</p>
      </header>

      <section className="globe-viewport" aria-label="沉浸式世界杯 3D 地球">
        <ErrorBoundary>
          <Suspense
            fallback={
              <section className="globe-stage globe-fallback" aria-label="世界杯 3D 地球加载中">
                <div className="globe-loading visible">
                  <span />
                  <p>加载 3D 地球引擎</p>
                </div>
              </section>
            }
          >
            <GlobeStage
              focusedGroup={null}
              selected={selected}
              autoRotate={autoRotate}
              resetSignal={resetSignal}
              onSelect={setSelected}
              onHoverName={setHoveredName}
              onFeatureCount={setFeatureCount}
            />
          </Suspense>
        </ErrorBoundary>
      </section>

      <div className="hover-chip" aria-live="polite">
        <span className="eyebrow">当前扫描</span>
        <strong>{hoveredName || '移动鼠标查看国家'}</strong>
      </div>

      <div className="control-dock" aria-label="地球控制">
        <button type="button" className="control-button" onClick={() => setAutoRotate((value) => !value)} aria-pressed={autoRotate}>
          {autoRotate ? '暂停旋转' : '继续旋转'}
        </button>
        <button type="button" className="control-button secondary" onClick={handleResetView}>
          回到主视角
        </button>
      </div>

      <InfoPanel selected={selected} hoveredName={hoveredName} />
    </main>
  );
}

export default App;
