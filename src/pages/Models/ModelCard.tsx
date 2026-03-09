import type { Model } from './mockData';
import { DownloadIcon, HeartIcon } from './icons';
import { getAvatarColor, getTaskBadgeClass, formatCount } from './utils';

export function ModelCard({ model }: { model: Model }) {
  const initials = model.author.slice(0, 2);
  const badgeClass = getTaskBadgeClass(model.task);

  return (
    <div className="model-card">
      <div
        className="model-card__avatar"
        style={{ backgroundColor: getAvatarColor(model.author) }}
      >
        {initials}
      </div>

      <div className="model-card__body">
        <p className="model-card__name">
          <span className="model-card__name-author">{model.author}/</span>
          {model.name}
        </p>
        <div className="model-card__meta">
          <span className={`task-badge ${badgeClass}`}>{model.task}</span>
          <span className="model-card__dot">·</span>
          <span className="model-card__param">{model.parameters}</span>
          <span className="model-card__dot">·</span>
          <span className="model-card__updated">Updated {model.updatedAt}</span>
          {model.isNew && <span className="model-card__new">New</span>}
        </div>
      </div>

      <div className="model-card__stats">
        <span className="model-card__stat">
          <DownloadIcon />
          {formatCount(model.downloads)}
        </span>
        <span className="model-card__stat">
          <HeartIcon />
          {formatCount(model.likes)}
        </span>
      </div>
    </div>
  );
}
