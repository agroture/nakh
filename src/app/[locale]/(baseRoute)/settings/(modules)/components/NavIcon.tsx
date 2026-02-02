import { MoonStar, SunIcon } from 'lucide-react';
import { useTheme } from 'next-themes';

import { useEffect, useState } from 'react';

export function NavIcon() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <div
      className="px-1"
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
    >
      {theme == 'light' ? (
        <MoonStar className="size-6" />
      ) : (
        <SunIcon className="size-6 dark:text-slate-400" />
      )}
    </div>
  );
}
