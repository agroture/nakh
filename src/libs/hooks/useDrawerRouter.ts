import { usePathname, useRouter } from '@i18n/navigation';
import { useSearchParams } from 'next/navigation';

export function useDrawerRouter() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function pushQuery(key: string, value?: string) {
    const params = new URLSearchParams(searchParams.toString());

    params.append(key, value ?? 'true');

    const newPath = `${pathname}${params.toString() ? '?' + params.toString() : ''}`;
    router.push(newPath, { scroll: false });
  }

  function isDrawerOpen(key: string, value?: string | number | boolean) {
    return searchParams.get(key) === `${value ?? 'true'}`;
  }

  return { pushQuery, isDrawerOpen, router };
}
