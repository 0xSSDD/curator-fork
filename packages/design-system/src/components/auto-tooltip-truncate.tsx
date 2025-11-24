import { Tooltip } from './tooltip.js';

interface AutoTooltipTruncateProps {
  text: string;
  max?: number;
  className?: string;
}

export const AutoTooltipTruncate: React.FC<AutoTooltipTruncateProps> = ({ text, max = 20, className = '' }) => {
  const isTruncated = text.length > max;
  const truncated = isTruncated ? `${text.slice(0, max)}...` : text;

  if (!isTruncated) {
    return <span className={className}>{text}</span>;
  }

  return (
    <Tooltip content={text}>
      <span className={className}>{truncated}</span>
    </Tooltip>
  );
};
