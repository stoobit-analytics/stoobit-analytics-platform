export const formatDate = (dateString: string): string => {
    const date = new Date(dateString);

    const formatter = new Intl.DateTimeFormat('en-GB', {
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
        timeZone: 'Europe/Berlin',
        timeZoneName: 'short',
    });

    return formatter.format(date);
};
