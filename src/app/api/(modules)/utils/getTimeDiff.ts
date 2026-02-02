export function getTimeOffset(userLastSeen: number) {
  const now = new Date().getTime();

  const differenceInMinutes = (now - userLastSeen) / (1000 * 60);

  if (differenceInMinutes < 2) return 0;
  else return userLastSeen;
}
