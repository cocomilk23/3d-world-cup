import { useEffect, useState } from 'react';
import { flagUrl } from '../data/participants';
import type { SelectedCountry, TournamentTeam } from '../types/geography';

interface InfoPanelProps {
  selected: SelectedCountry | null;
  hoveredName: string;
}

function TeamFlag({ team }: { team: TournamentTeam }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [team.id]);

  if (failed) {
    return <div className="flag-fallback">{team.fifaCode}</div>;
  }

  return (
    <img
      className="team-flag"
      src={flagUrl(team.flagCode)}
      alt={`${team.cnName}国旗`}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

export function InfoPanel({ selected, hoveredName }: InfoPanelProps) {
  const team = selected?.team ?? null;

  return (
    <aside className={team ? 'info-panel has-selection' : 'info-panel is-idle'} aria-label="国家信息">
      <div className="panel-topline">
        <span className="eyebrow">国家信息</span>
        <strong>{team ? '已选中参赛国' : hoveredName || '等待选择参赛国'}</strong>
      </div>

      {team ? (
        <article className="team-sheet">
          <div className="team-identity">
            <TeamFlag team={team} />
            <div>
              <h2>{team.cnName}</h2>
              <p>{team.enName}</p>
            </div>
          </div>

          <dl className="meta-list compact">
            <div>
              <dt>所属洲</dt>
              <dd>{team.continent}</dd>
            </div>
            <div>
              <dt>官方语言</dt>
              <dd>{team.officialLanguages}</dd>
            </div>
            <div>
              <dt>FIFA 世界排名</dt>
              <dd>第 {team.fifaRank} 位</dd>
            </div>
            <div>
              <dt>所在小组</dt>
              <dd>{team.group} 组</dd>
            </div>
          </dl>
        </article>
      ) : (
        <article className="empty-state">
          <h2>点击金色国家</h2>
          <p>右侧只显示所属洲、官方语言、FIFA 世界排名和所在小组。</p>
        </article>
      )}
    </aside>
  );
}
