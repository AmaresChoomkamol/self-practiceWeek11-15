function formatDate(dateString) {
    const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    
    const formatted = new Date(dateString).toLocaleString('en-GB', { 
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false, 
    });
    
    return `${formatted} (${userTimezone})`;
}
