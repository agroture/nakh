import { DragIcon } from './DragIcon';

interface Props {
  headTitle: string;
  isEditModeEnabled: boolean;
  headDescription?: React.ReactNode;
}

export function DraggableRowItemHead({
  headTitle,
  headDescription,
  isEditModeEnabled,
}: Props) {
  return (
    <div className="flex min-h-7 items-center transition-all">
      <DragIcon isEditModeEnabled={isEditModeEnabled} />
      <div data-description={!!headDescription} className="group ps-1">
        <p className="font-semibold group-data-[description='true']:mb-1">
          {headTitle}
        </p>
        {!!headDescription && (
          <p className="text-secondary text-xs font-medium">
            {headDescription}
          </p>
        )}
      </div>
    </div>
  );
}
