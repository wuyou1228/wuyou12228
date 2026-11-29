export interface BookingDate {
  id: string;
  date: string;
  weekday: string;
  fullDate: string;
}

export const bookingDates: BookingDate[] = [
  { id: 'today', date: '11月29日', weekday: '今天', fullDate: '2026-11-29' },
  { id: 'tomorrow', date: '11月30日', weekday: '明天', fullDate: '2026-11-30' },
  { id: 'later', date: '12月01日', weekday: '周二', fullDate: '2026-12-01' }
];

export const bookingSlots: string[] = [
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '11:00',
  '13:30',
  '14:00',
  '15:30'
];
