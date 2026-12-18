'use client';

import { useEffect, useState } from 'react';

const TIME_ZONE = 'Asia/Colombo';

const formatToday = () => {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: TIME_ZONE,
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).formatToParts(new Date());

  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  const day = get('day');
  const month = get('month');
  const year = get('year');

  return { label: `${day}.${month}.${year}`, iso: `${year}-${month}-${day}` };
};

/**
 * Shows today's date (Sri Lanka time) as DD.MM.YYYY and refreshes it in the visitor's browser,
 * so it is correct every day without a rebuild (works with static export too).
 * It renders an invisible placeholder first so server and client HTML match and the layout does not jump.
 */
const LastUpdatedDate = () => {
  const [today, setToday] = useState<{ label: string; iso: string } | null>(null);

  useEffect(() => {
    setToday(formatToday());
  }, []);

  return (
    <time dateTime={today?.iso} className={today ? undefined : 'invisible'}>
      {today?.label ?? '00.00.0000'}
    </time>
  );
};

export default LastUpdatedDate;
