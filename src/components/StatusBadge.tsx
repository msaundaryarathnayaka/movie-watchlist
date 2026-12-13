import { WATCH_STATUSES, type WatchStatus } from '../types/movie';

interface StatusBadgeProps {
  status: WatchStatus;
}

function StatusBadge({ status }: StatusBadgeProps) {
  const label = WATCH_STATUSES.find((s) => s.value === status)?.label ?? status;
  return <span className={`badge badge-${status}`}>{label}</span>;
}

export default StatusBadge;