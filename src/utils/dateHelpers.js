import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  isAfter,
  isBefore,
} from 'date-fns';

export const getCalendarDays = (currentDate) => {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);

  const startDate = startOfWeek(monthStart, { weekStartsOn: 1 });
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

  return eachDayOfInterval({
    start: startDate,
    end: endDate,
  });
};

export const checkIsSameMonth = (date, currentMonth) => {
  return isSameMonth(date, currentMonth);
};

export const checkIsSameDay = (date1, date2) => {
  if (!date1 || !date2) return false;
  return isSameDay(date1, date2);
};

export const isDayBetween = (day, startDate, endDate) => {
  if (!startDate || !endDate) return false;
  return isAfter(day, startDate) && isBefore(day, endDate);
};
