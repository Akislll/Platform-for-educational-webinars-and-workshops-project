export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

export const formatTime = (timeString) => {
  const [hours, minutes] = timeString.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const formattedHour = hour % 12 || 12;
  return `${formattedHour}:${minutes} ${ampm}`;
};

export const formatDateTime = (date, time) => {
  return `${formatDate(date)} at ${formatTime(time)}`;
};

export const calculateAvailableSeats = (totalSeats, registeredCount) => {
  return Math.max(0, totalSeats - registeredCount);
};

export const isWebinarFull = (totalSeats, registeredCount) => {
  return registeredCount >= totalSeats;
};

export const getWebinarStatus = (date) => {
  const webinarDate = new Date(date);
  const today = new Date();
  
  if (webinarDate < today) {
    return 'completed';
  } else if (webinarDate.toDateString() === today.toDateString()) {
    return 'live';
  } else {
    return 'upcoming';
  }
};

export const filterWebinars = (webinars, { search, category, level, sortBy }) => {
  let filtered = [...webinars];

  // Search filter
  if (search) {
    const searchLower = search.toLowerCase();
    filtered = filtered.filter(
      w =>
        w.title.toLowerCase().includes(searchLower) ||
        w.description.toLowerCase().includes(searchLower) ||
        w.instructor.toLowerCase().includes(searchLower) ||
        w.tags.some(tag => tag.toLowerCase().includes(searchLower))
    );
  }

  // Category filter
  if (category && category !== 'all') {
    filtered = filtered.filter(w => w.category === category);
  }

  // Level filter
  if (level && level !== 'all') {
    filtered = filtered.filter(w => w.level === level);
  }

  // Sort
  if (sortBy) {
    switch (sortBy) {
      case 'date-asc':
        filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
        break;
      case 'date-desc':
        filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
        break;
      case 'title-asc':
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'title-desc':
        filtered.sort((a, b) => b.title.localeCompare(a.title));
        break;
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'popular':
        filtered.sort((a, b) => b.registeredCount - a.registeredCount);
        break;
      default:
        break;
    }
  }

  return filtered;
};

export const paginateArray = (array, page, itemsPerPage) => {
  const startIndex = (page - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  return {
    items: array.slice(startIndex, endIndex),
    totalPages: Math.ceil(array.length / itemsPerPage),
    currentPage: page,
    totalItems: array.length
  };
};

export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePassword = (password) => {
  return password.length >= 6;
};

export const getInitials = (name) => {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

/**
 * Check if a webinar is ready to go live based on its scheduled date and time
 * @param {string} webinarDate - Date in YYYY-MM-DD format
 * @param {string} webinarTime - Time in HH:MM format
 * @param {number} minutesBefore - How many minutes before scheduled time to allow (default: 15)
 * @returns {object} - { canGoLive: boolean, reason: string, timeUntil: string }
 */
export const canWebinarGoLive = (webinarDate, webinarTime, minutesBefore = 15) => {
  try {
    // Parse the webinar date and time
    const [year, month, day] = webinarDate.split('-').map(Number);
    const [hours, minutes] = webinarTime.split(':').map(Number);
    
    // Create the scheduled datetime
    const scheduledDateTime = new Date(year, month - 1, day, hours, minutes);
    
    // Get current time
    const now = new Date();
    
    // Calculate the earliest allowed start time (minutesBefore before scheduled)
    const earliestStartTime = new Date(scheduledDateTime.getTime() - (minutesBefore * 60 * 1000));
    
    // Calculate time difference in milliseconds
    const timeDiff = scheduledDateTime.getTime() - now.getTime();
    const timeDiffMinutes = Math.floor(timeDiff / (1000 * 60));
    const timeDiffHours = Math.floor(timeDiffMinutes / 60);
    const timeDiffDays = Math.floor(timeDiffHours / 24);
    
    // Check if current time is within the allowed window
    if (now >= earliestStartTime) {
      return {
        canGoLive: true,
        reason: 'Ready to start',
        timeUntil: 'Now',
        scheduledTime: scheduledDateTime,
        currentTime: now
      };
    }
    
    // Calculate human-readable time until allowed
    let timeUntilText = '';
    if (timeDiffDays > 0) {
      timeUntilText = `${timeDiffDays} day${timeDiffDays > 1 ? 's' : ''}`;
    } else if (timeDiffHours > 0) {
      timeUntilText = `${timeDiffHours} hour${timeDiffHours > 1 ? 's' : ''}`;
    } else if (timeDiffMinutes > 0) {
      timeUntilText = `${timeDiffMinutes} minute${timeDiffMinutes > 1 ? 's' : ''}`;
    } else {
      timeUntilText = 'less than a minute';
    }
    
    return {
      canGoLive: false,
      reason: `Too early - session can start ${minutesBefore} minutes before scheduled time`,
      timeUntil: timeUntilText,
      scheduledTime: scheduledDateTime,
      currentTime: now,
      minutesUntilAllowed: timeDiffMinutes - minutesBefore
    };
  } catch (error) {
    console.error('Error checking if webinar can go live:', error);
    return {
      canGoLive: false,
      reason: 'Invalid date or time format',
      timeUntil: 'Unknown',
      error: error.message
    };
  }
};

/**
 * Get formatted time remaining until webinar
 * @param {string} webinarDate - Date in YYYY-MM-DD format
 * @param {string} webinarTime - Time in HH:MM format
 * @returns {string} - Human-readable time remaining
 */
export const getTimeUntilWebinar = (webinarDate, webinarTime) => {
  const result = canWebinarGoLive(webinarDate, webinarTime, 0);
  return result.timeUntil;
};

/**
 * Check if a webinar has already passed
 * @param {string} webinarDate - Date in YYYY-MM-DD format
 * @param {string} webinarTime - Time in HH:MM format
 * @param {number} durationMinutes - Webinar duration in minutes
 * @returns {boolean} - True if webinar has ended
 */
export const hasWebinarEnded = (webinarDate, webinarTime, durationMinutes = 60) => {
  try {
    const [year, month, day] = webinarDate.split('-').map(Number);
    const [hours, minutes] = webinarTime.split(':').map(Number);
    
    const scheduledDateTime = new Date(year, month - 1, day, hours, minutes);
    const endDateTime = new Date(scheduledDateTime.getTime() + (durationMinutes * 60 * 1000));
    const now = new Date();
    
    return now > endDateTime;
  } catch (error) {
    console.error('Error checking if webinar has ended:', error);
    return false;
  }
};