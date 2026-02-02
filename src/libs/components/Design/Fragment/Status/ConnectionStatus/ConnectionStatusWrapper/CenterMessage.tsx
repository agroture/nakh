import { Icon } from '../../../../Icon';
import { LoadingDots } from '../../../Loader';

interface Props {
  isError: boolean;
  isLoading: boolean;
  errorMessage: string;
  statusColor?: string;
  loadingMessage: string;
}

export default function CenterMessage({
  statusColor,
  isError,
  isLoading,
  errorMessage,
  loadingMessage,
}: Props) {
  return (
    <div className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2 text-center dark:text-slate-50">
      {isLoading ? (
        <LoadingDots color={statusColor} />
      ) : (
        <Icon name="Plugs" color="danger" className="size-10 animate-pulse" />
      )}
      <span>{isError ? errorMessage : loadingMessage}</span>
    </div>
  );
}
