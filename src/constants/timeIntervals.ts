import { TimeFilterOption } from '../types';

// NOTE: Upstox API supports various intervals: 1minute, 5minute, 15minute, 30minute, 60minute, day, week, month
// Intraday data (minute intervals) available for recent dates
export const TIME_FILTERS: TimeFilterOption[] = [
  {
    label: '1D',
    value: '1d',
    interval: '1day',
    outputsize: 1,
  },
  {
    label: '5D',
    value: '5d',
    interval: '1day',
    outputsize: 5,
  },
  {
    label: '1M',
    value: '1m',
    interval: '1day',
    outputsize: 30,
  },
  {
    label: '6M',
    value: '6m',
    interval: '1day',
    outputsize: 180,
  },
  {
    label: '1Y',
    value: '1y',
    interval: '1week',
    outputsize: 52,
  },
  {
    label: '5Y',
    value: '5y',
    interval: '1month',
    outputsize: 60,
  },
  {
    label: 'MAX',
    value: 'max',
    interval: '1month',
  },
];

export const DEFAULT_TIME_FILTER = TIME_FILTERS[0]; // 1D
