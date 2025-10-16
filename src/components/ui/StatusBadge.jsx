import Badge from '../ui/Badge';
import { STATUS_TYPES } from '../../utils/constants';

export default function StatusBadge({ status }) {
  const getVariant = (status) => {
    switch (status) {
      case STATUS_TYPES.COMPLETED:
        return 'completed';
      case STATUS_TYPES.INCOMPLETE:
        return 'incomplete';
      case STATUS_TYPES.MISSING:
        return 'missing';
      default:
        return 'default';
    }
  };

  const getLabel = (status) => {
    switch (status) {
      case STATUS_TYPES.COMPLETED:
        return 'COMPLETED';
      case STATUS_TYPES.INCOMPLETE:
        return 'INCOMPLETE';
      case STATUS_TYPES.MISSING:
        return 'MISSING';
      default:
        return status?.toUpperCase() || 'UNKNOWN';
    }
  };

  return (
    <Badge variant={getVariant(status)}>
      {getLabel(status)}
    </Badge>
  );
}
