import { GradientCard } from '@panel/design';

interface Props {
  sender: string;
}

export function UserProfilePic({ sender }: Props) {
  return (
    <div className="relative">
      <div className="sticky top-20">
        <GradientCard className="size-8 rounded-full text-xs">
          {sender.slice(4, 5)}
        </GradientCard>
      </div>
    </div>
  );
}
