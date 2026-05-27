/**
 * Formats a date string or object to Indian Standard Time (IST).
 * @param {Date|string|number} date - The date to format.
 * @param {Object} options - Standard Intl.DateTimeFormat options.
 * @returns {string} - Formatted date string in IST.
 */
export const formatToIST = (date, options = {}) => {
  const d = new Date(date);
  return d.toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    ...options
  });
};

/**
 * Gets the current time in IST format for logs.
 */
export const getCurrentIST = () => {
    return new Date().toLocaleTimeString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
    });
};
