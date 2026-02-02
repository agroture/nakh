import { Icon } from '../../../Icon';

interface Props {
  isError: boolean;
  errorMessage: string;
}

export function ExpectedError({ isError, errorMessage }: Props) {
  return (
    isError && (
      <div className="mx-auto flex w-fit flex-col items-center justify-center gap-1.5 py-2 text-xs">
        <Icon name="Plugs" color="danger" className="size-10 animate-pulse" />
        <p className="font-medium">{errorMessage}</p>
      </div>
    )
  );
}
