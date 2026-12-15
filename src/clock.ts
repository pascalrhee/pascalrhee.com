// Ported from Tobias Echenique's MmFooter.jsx under the MIT license in public/licenses.
export function getClockParts(date: Date) {
  const formattedDate = date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'numeric',
    day: 'numeric',
  });
  const formattedTime = date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: 'numeric',
    hour12: true,
  });

  return {
    date: formattedDate.replace(/,/g, ''),
    time: formattedTime.replace(/(AM|PM)/, '').trim(),
    meridiem: formattedTime.match(/AM|PM/)?.[0] ?? '',
  };
}
