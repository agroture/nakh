'use client';

import { AllTopicMainView, NavIcons } from '@allTopic/components';
import { useGetAllTopic, useGetUser } from '@allTopic/services';
import { AppShell, RootShell } from '@panel/shell';
import Logo from '@public/logo/192.png';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

export default function AllTopicPage() {
  const t = useTranslations('allTopic');

  const getUser = useGetUser();
  const { data, isLoading, isError } = useGetAllTopic();

  return (
    <RootShell
      isError={isError || getUser.isError}
      isLoading={isLoading || getUser.isLoading}
    >
      {data != undefined && (
        <AppShell
          hasPrevPath={false}
          navIcon={<NavIcons />}
          navTitle={
            <div className="flex items-center gap-2">
              <Image
                src={Logo}
                alt="logo"
                loading="eager"
                draggable={false}
                placeholder="blur"
                className="size-10 hue-rotate-100 dark:contrast-50 dark:hue-rotate-110"
              />
              <h1 className="text-xl font-extrabold">{t('navbar.title')}</h1>
            </div>
          }
        >
          <AllTopicMainView allTopic={data} />
        </AppShell>
      )}
    </RootShell>
  );
}
