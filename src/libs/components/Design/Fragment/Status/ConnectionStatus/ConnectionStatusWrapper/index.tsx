import { BubbleCircleItems } from './BubbelCircleItems';
import CenterMessage from './CenterMessage';

interface Props {
  isError: boolean;
  isLoading: boolean;
  errorMessage: string;
  statusColor?: string;
  loadingMessage: string;
}

export function ConnectionStatusWrapper({
  statusColor = 'var(--color-sail-200)',
  isError,
  isLoading,
  errorMessage,
  loadingMessage,
}: Props) {
  return (
    (isLoading || isError) && (
      <div
        style={{ height: `70dvh` }}
        className="flex transform-gpu items-center justify-center will-change-transform"
      >
        <CenterMessage
          statusColor={statusColor}
          isError={isError}
          isLoading={isLoading}
          errorMessage={errorMessage}
          loadingMessage={loadingMessage}
        />
        <BubbleCircleItems statusColor={statusColor} isError={isError} />
      </div>
    )
  );
}
