import { cn } from '@panel/utils';
import Image from 'next/image';

interface Props {
  name: string;
  pack: string;
  size: number;
  className?: string;
}

export function SvgIcon({ name, pack, className, size = 64 }: Props) {
  return (
    <Image
      width={size}
      height={size}
      draggable={false}
      alt={`${name}-icon`}
      src={`/svg/${pack}/${name}.svg`}
      className={cn('select-none', className)}
    />
  );
}
