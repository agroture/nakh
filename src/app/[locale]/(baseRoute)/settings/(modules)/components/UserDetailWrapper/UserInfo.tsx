import type { UserDetail } from '@settings/generics';
import { useTranslations } from 'next-intl';

interface Props {
  userDetail: UserDetail;
}

export function UserInfo({ userDetail }: Props) {
  const t = useTranslations('settings.main.userStatus');

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="flex items-center gap-1 text-sm font-bold dark:text-slate-50">
        <p>{t('userName')}:</p>
        <p>{userDetail.name}</p>
      </div>

      <div className="divide-secondary/20 text-secondary flex items-center gap-2 divide-x text-sm dark:divide-slate-500 dark:text-slate-400">
        <div dir="ltr" className="pe-2 font-mono">
          @{userDetail.authKey}
        </div>
        <div className="flex items-center gap-1">
          <p>{t('status')}:</p>
          <div className="w-full">
            {userDetail.status == 0 ? (
              <div>انلاین</div>
            ) : userDetail.status === -1 ? (
              <div>Unkown</div>
            ) : (
              <div>
                {new Date(userDetail.status).toLocaleDateString('fa', {
                  hour: '2-digit',
                  minute: '2-digit',
                  weekday: 'long',
                  day: '2-digit',
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
