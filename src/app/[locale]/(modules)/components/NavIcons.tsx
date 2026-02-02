import { Icon } from '@panel/design';
import { useRouter } from 'next/navigation';

export function NavIcons() {
  const router = useRouter();

  return (
    <div className="flex items-center gap-2">
      <div
        className="px-1"
        onClick={() => {
          router.push('/settings');
        }}
      >
        <Icon name="List" size={'lg'} />
      </div>
    </div>
  );
}
