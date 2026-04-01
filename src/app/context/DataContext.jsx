import { createContext, useContext, useState, useEffect } from 'react';
import { generateMockData } from '../utils/mockData';
import { showNotificationToast } from '../utils/notificationHelpers';

const DataContext = createContext(undefined);

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    // During development, provide a fallback to prevent crashes during HMR
    if (import.meta.env.DEV) {
      console.warn('⚠️ useData called outside DataProvider - likely due to HMR. Providing fallback.');
      return {
        webinars: [],
        users: [],
        registrations: [],
        resources: [],
        liveSessions: {},
        chatMessages: {},
        polls: {},
        exams: [],
        examResults: [],
        feedbacks: [],
        addWebinar: () => {},
        updateWebinar: () => {},
        deleteWebinar: () => {},
        getWebinarById: () => null,
        addUser: () => {},
        updateUser: () => {},
        deleteUser: () => {},
        getUserById: () => null,
        addRegistration: () => {},
        updateRegistration: () => {},
        deleteRegistration: () => {},
        cancelRegistration: () => {},
        getRegistrationsByUser: () => [],
        getRegistrationsByWebinar: () => [],
        isUserRegistered: () => false,
        addResource: () => {},
        updateResource: () => {},
        deleteResource: () => {},
        getResourcesByWebinar: () => [],
        startWebinar: () => {},
        endWebinar: () => {},
        joinSession: () => {},
        leaveSession: () => {},
        removeParticipant: () => {},
        toggleHandRaise: () => {},
        toggleChatEnabled: () => {},
        updateHostControls: () => {},
        getLiveSession: () => null,
        sendChatMessage: () => {},
        getChatMessages: () => [],
        createPoll: () => '',
        votePoll: () => {},
        closePoll: () => {},
        getWebinarPolls: () => ({}),
        addExam: () => {},
        updateExam: () => {},
        deleteExam: () => {},
        getExamById: () => null,
        getExamsByWebinar: () => [],
        addExamResult: () => {},
        getExamResult: () => null,
        getUserExamResults: () => [],
        getExamResults: () => [],
        addFeedback: () => {},
        updateFeedback: () => {},
        deleteFeedback: () => {},
        getFeedbacksByWebinar: () => [],
        getFeedbacksByUser: () => [],
        getFeedbacksByExam: () => []
      };
    }
    
    throw new Error('useData must be used within DataProvider');
  }
  return context;
};

export const DataProvider = ({ children }) => {
  const [webinars, setWebinars] = useState(() => {
    const saved = localStorage.getItem('eduweb-webinars');
    if (saved) {
      return JSON.parse(saved);
    }
    const mock = generateMockData();
    return mock.webinars;
  });

  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('eduweb-users');
    if (saved) {
      return JSON.parse(saved);
    }
    const mock = generateMockData();
    return mock.users;
  });

  const [registrations, setRegistrations] = useState(() => {
    const saved = localStorage.getItem('eduweb-registrations');
    if (saved) {
      return JSON.parse(saved);
    }
    const mock = generateMockData();
    return mock.registrations;
  });

  const [resources, setResources] = useState(() => {
    const saved = localStorage.getItem('eduweb-resources');
    if (saved) {
      return JSON.parse(saved);
    }
    const mock = generateMockData();
    return mock.resources;
  });

  const [liveSessions, setLiveSessions] = useState(() => {
    const saved = localStorage.getItem('eduweb-live-sessions');
    if (saved) {
      return JSON.parse(saved);
    }
    return {};
  });

  const [chatMessages, setChatMessages] = useState(() => {
    const saved = localStorage.getItem('eduweb-chat-messages');
    if (saved) {
      return JSON.parse(saved);
    }
    return {};
  });

  const [polls, setPolls] = useState(() => {
    const saved = localStorage.getItem('eduweb-polls');
    return saved ? JSON.parse(saved) : {};
  });

  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('eduweb-notifications');
    return saved ? JSON.parse(saved) : [];
  });

  const [exams, setExams] = useState(() => {
    const saved = localStorage.getItem('eduweb-exams');
    return saved ? JSON.parse(saved) : [];
  });

  const [examResults, setExamResults] = useState(() => {
    const saved = localStorage.getItem('eduweb-exam-results');
    return saved ? JSON.parse(saved) : [];
  });

  const [feedbacks, setFeedbacks] = useState(() => {
    const saved = localStorage.getItem('eduweb-feedbacks');
    return saved ? JSON.parse(saved) : [];
  });

  // Persist data to localStorage
  useEffect(() => {
    localStorage.setItem('eduweb-webinars', JSON.stringify(webinars));
  }, [webinars]);

  useEffect(() => {
    localStorage.setItem('eduweb-users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('eduweb-registrations', JSON.stringify(registrations));
  }, [registrations]);

  useEffect(() => {
    localStorage.setItem('eduweb-resources', JSON.stringify(resources));
  }, [resources]);

  useEffect(() => {
    localStorage.setItem('eduweb-live-sessions', JSON.stringify(liveSessions));
  }, [liveSessions]);

  useEffect(() => {
    localStorage.setItem('eduweb-chat-messages', JSON.stringify(chatMessages));
  }, [chatMessages]);

  useEffect(() => {
    localStorage.setItem('eduweb-polls', JSON.stringify(polls));
  }, [polls]);

  useEffect(() => {
    localStorage.setItem('eduweb-notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('eduweb-exams', JSON.stringify(exams));
  }, [exams]);

  useEffect(() => {
    localStorage.setItem('eduweb-exam-results', JSON.stringify(examResults));
  }, [examResults]);

  useEffect(() => {
    localStorage.setItem('eduweb-feedbacks', JSON.stringify(feedbacks));
  }, [feedbacks]);

  // ✅ REAL-TIME SYNC: Listen for localStorage changes from other tabs/components
  useEffect(() => {
    console.log('🔧 Real-time sync initialized');
    
    const handleStorageChange = (e) => {
      console.log('📡 Storage event detected:', e.key);
      
      // Only handle changes from other sources (not this tab's own changes)
      if (e.key === 'eduweb-webinars' && e.newValue) {
        try {
          const newWebinars = JSON.parse(e.newValue);
          console.log('📡 Real-time sync: Webinars updated from another source', newWebinars.length);
          setWebinars(newWebinars);
        } catch (error) {
          console.error('Error parsing webinars:', error);
        }
      }
      
      if (e.key === 'eduweb-users' && e.newValue) {
        try {
          const newUsers = JSON.parse(e.newValue);
          console.log('📡 Real-time sync: Users updated from another source');
          setUsers(newUsers);
        } catch (error) {
          console.error('Error parsing users:', error);
        }
      }
      
      if (e.key === 'eduweb-registrations' && e.newValue) {
        try {
          const newRegistrations = JSON.parse(e.newValue);
          console.log('📡 Real-time sync: Registrations updated from another source');
          setRegistrations(newRegistrations);
        } catch (error) {
          console.error('Error parsing registrations:', error);
        }
      }
      
      if (e.key === 'eduweb-resources' && e.newValue) {
        try {
          const newResources = JSON.parse(e.newValue);
          console.log('📡 Real-time sync: Resources updated from another source');
          setResources(newResources);
        } catch (error) {
          console.error('Error parsing resources:', error);
        }
      }
      
      if (e.key === 'eduweb-live-sessions' && e.newValue) {
        try {
          const newSessions = JSON.parse(e.newValue);
          console.log('📡 Real-time sync: Live sessions updated from another source');
          setLiveSessions(newSessions);
        } catch (error) {
          console.error('Error parsing live sessions:', error);
        }
      }
    };

    // Listen for storage events (cross-tab communication)
    window.addEventListener('storage', handleStorageChange);

    // Also poll localStorage periodically for same-tab updates
    const pollInterval = setInterval(() => {
      try {
        // Read from localStorage
        const savedWebinars = localStorage.getItem('eduweb-webinars');
        const savedUsers = localStorage.getItem('eduweb-users');
        const savedRegistrations = localStorage.getItem('eduweb-registrations');
        const savedResources = localStorage.getItem('eduweb-resources');
        const savedSessions = localStorage.getItem('eduweb-live-sessions');

        // Force update by creating new Date to trigger re-read
        setWebinars(prev => {
          if (!savedWebinars) return prev;
          const parsed = JSON.parse(savedWebinars);
          const prevStr = JSON.stringify(prev);
          const newStr = JSON.stringify(parsed);
          if (prevStr !== newStr) {
            console.log('🔄 Polling sync: Webinars updated', {
              count: parsed.length,
              liveCount: parsed.filter(w => w.status === 'live').length
            });
            return parsed;
          }
          return prev;
        });

        setUsers(prev => {
          if (!savedUsers) return prev;
          const parsed = JSON.parse(savedUsers);
          if (JSON.stringify(prev) !== JSON.stringify(parsed)) {
            console.log('🔄 Polling sync: Users updated');
            return parsed;
          }
          return prev;
        });

        setRegistrations(prev => {
          if (!savedRegistrations) return prev;
          const parsed = JSON.parse(savedRegistrations);
          if (JSON.stringify(prev) !== JSON.stringify(parsed)) {
            console.log('🔄 Polling sync: Registrations updated');
            return parsed;
          }
          return prev;
        });

        setResources(prev => {
          if (!savedResources) return prev;
          const parsed = JSON.parse(savedResources);
          if (JSON.stringify(prev) !== JSON.stringify(parsed)) {
            console.log('🔄 Polling sync: Resources updated');
            return parsed;
          }
          return prev;
        });

        setLiveSessions(prev => {
          if (!savedSessions) return prev;
          const parsed = JSON.parse(savedSessions);
          if (JSON.stringify(prev) !== JSON.stringify(parsed)) {
            console.log('🔄 Polling sync: Live sessions updated');
            return parsed;
          }
          return prev;
        });
      } catch (error) {
        console.error('Polling sync error:', error);
      }
    }, 1000); // Poll every 1 second for real-time feel

    console.log('✅ Polling started, interval ID:', pollInterval);

    return () => {
      console.log('🔧 Cleaning up sync listeners');
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(pollInterval);
    };
  }, []); // No dependencies - set up once on mount

  // Webinar CRUD
  const addWebinar = (webinar) => {
    const newWebinar = {
      ...webinar,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      createdBy: webinar.createdBy || null // Track who created the webinar
    };
    setWebinars(prev => [newWebinar, ...prev]);
    
    // Create notification for all users (students) about the new webinar
    setTimeout(() => {
      users.filter(u => u.role === 'user').forEach(user => {
        addNotification({
          userId: user.id,
          type: 'new_webinar',
          status: 'info',
          title: 'New Webinar Available!',
          message: `${newWebinar.title} by ${newWebinar.instructor} has been added. Register now!`,
          webinarId: newWebinar.id
        });
      });
    }, 100);
    
    return newWebinar;
  };

  const updateWebinar = (id, updates) => {
    console.log('🔧 updateWebinar called:', { id, idType: typeof id, updates });
    setWebinars(prev => {
      const updated = prev.map(w => {
        // Handle both string and number IDs
        const match = w.id == id || w.id === id || String(w.id) === String(id);
        if (match) {
          console.log('✅ Found webinar to update:', w.id, 'with status:', updates.status);
          return { ...w, ...updates, updatedAt: new Date().toISOString() };
        }
        return w;
      });
      console.log('📊 After update, webinars:', updated.map(w => ({ id: w.id, status: w.status, title: w.title })));
      return updated;
    });
  };

  const deleteWebinar = (id) => {
    console.log('🗑️ deleteWebinar called:', { id, idType: typeof id });
    setWebinars(prev => {
      const filtered = prev.filter(w => {
        const match = w.id == id || w.id === id || String(w.id) === String(id);
        return !match;
      });
      console.log('📊 After delete, remaining webinars:', filtered.length);
      return filtered;
    });
    // Also remove related registrations
    setRegistrations(prev => prev.filter(r => {
      const match = r.webinarId == id || r.webinarId === id || String(r.webinarId) === String(id);
      return !match;
    }));
    // Also remove related resources
    setResources(prev => prev.filter(r => {
      const match = r.webinarId == id || r.webinarId === id || String(r.webinarId) === String(id);
      return !match;
    }));
  };

  // User CRUD
  const addUser = (user) => {
    const newUser = {
      ...user,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    setUsers(prev => [newUser, ...prev]);
    return newUser;
  };

  const updateUser = (id, updates) => {
    setUsers(prev =>
      prev.map(u => u.id === id ? { ...u, ...updates, updatedAt: new Date().toISOString() } : u)
    );
  };

  const deleteUser = (id) => {
    setUsers(prev => prev.filter(u => u.id !== id));
    // Also remove user's registrations
    setRegistrations(prev => prev.filter(r => r.userId !== id));
  };

  // Registration CRUD
  const addRegistration = (registration) => {
    const newRegistration = {
      ...registration,
      id: Date.now().toString(),
      status: 'confirmed',
      registeredAt: new Date().toISOString()
    };
    setRegistrations(prev => [newRegistration, ...prev]);
    
    // Create notification for the user who registered
    const webinar = webinars.find(w => String(w.id) === String(registration.webinarId));
    if (webinar) {
      setTimeout(() => {
        addNotification({
          userId: registration.userId,
          type: 'registration',
          status: 'success',
          title: 'Registration Confirmed!',
          message: `You have successfully registered for "${webinar.title}" on ${webinar.date} at ${webinar.time}`,
          webinarId: webinar.id
        });
      }, 100);
    }
    
    return newRegistration;
  };

  const updateRegistration = (id, updates) => {
    setRegistrations(prev =>
      prev.map(r => r.id === id ? { ...r, ...updates } : r)
    );
  };

  const deleteRegistration = (id) => {
    setRegistrations(prev => prev.filter(r => r.id !== id));
  };

  const cancelRegistration = (userId, webinarId) => {
    setRegistrations(prev =>
      prev.filter(r => !(r.userId === userId && String(r.webinarId) === String(webinarId)))
    );
  };

  // Resource CRUD
  const addResource = (resource) => {
    const newResource = {
      ...resource,
      id: Date.now().toString(),
      uploadedAt: new Date().toISOString()
    };
    setResources(prev => [newResource, ...prev]);
    return newResource;
  };

  const updateResource = (id, updates) => {
    setResources(prev =>
      prev.map(r => r.id === id ? { ...r, ...updates } : r)
    );
  };

  const deleteResource = (id) => {
    setResources(prev => prev.filter(r => r.id !== id));
  };

  // Utility functions
  const getWebinarById = (id) => webinars.find(w => String(w.id) === String(id));
  const getUserById = (id) => users.find(u => u.id === id);
  const getRegistrationsByUser = (userId) => registrations.filter(r => r.userId === userId);
  const getRegistrationsByWebinar = (webinarId) => registrations.filter(r => String(r.webinarId) === String(webinarId));
  const getResourcesByWebinar = (webinarId) => resources.filter(r => String(r.webinarId) === String(webinarId));
  const isUserRegistered = (userId, webinarId) =>
    registrations.some(r => r.userId === userId && String(r.webinarId) === String(webinarId));

  // Live Session Management
  const startWebinar = (webinarId) => {
    updateWebinar(webinarId, { status: 'live' });
    setLiveSessions(prev => ({
      ...prev,
      [webinarId]: {
        isLive: true,
        startedAt: new Date().toISOString(),
        participants: [],
        chatEnabled: true,
        hostControls: {
          isMuted: false,
          isCameraOn: true,
          isScreenSharing: false
        }
      }
    }));
    setChatMessages(prev => ({ ...prev, [webinarId]: [] }));
    
    // Create notification for all registered users about webinar going live
    const webinar = webinars.find(w => String(w.id) === String(webinarId));
    const registeredUsers = registrations.filter(r => String(r.webinarId) === String(webinarId));
    if (webinar && registeredUsers.length > 0) {
      setTimeout(() => {
        registeredUsers.forEach(reg => {
          addNotification({
            userId: reg.userId,
            type: 'webinar_live',
            status: 'reminder',
            title: 'Webinar is LIVE NOW! 🔴',
            message: `"${webinar.title}" by ${webinar.instructor} has started. Join now!`,
            webinarId: webinar.id
          });
        });
      }, 100);
    }
  };

  const endWebinar = (webinarId) => {
    updateWebinar(webinarId, { status: 'completed' });
    setLiveSessions(prev => {
      const updated = { ...prev };
      if (updated[webinarId]) {
        updated[webinarId] = {
          ...updated[webinarId],
          isLive: false,
          endedAt: new Date().toISOString()
        };
      }
      return updated;
    });
  };

  const joinSession = (webinarId, userId) => {
    setLiveSessions(prev => {
      const session = prev[webinarId] || {};
      const participants = session.participants || [];
      
      if (!participants.find(p => p.userId === userId)) {
        return {
          ...prev,
          [webinarId]: {
            ...session,
            participants: [
              ...participants,
              {
                userId,
                joinedAt: new Date().toISOString(),
                handRaised: false,
                isMuted: true
              }
            ]
          }
        };
      }
      return prev;
    });
  };

  const leaveSession = (webinarId, userId) => {
    setLiveSessions(prev => {
      const session = prev[webinarId];
      if (!session) return prev;
      
      return {
        ...prev,
        [webinarId]: {
          ...session,
          participants: session.participants.filter(p => p.userId !== userId)
        }
      };
    });
  };

  const removeParticipant = (webinarId, userId) => {
    leaveSession(webinarId, userId);
  };

  const toggleHandRaise = (webinarId, userId) => {
    setLiveSessions(prev => {
      const session = prev[webinarId];
      if (!session) return prev;
      
      return {
        ...prev,
        [webinarId]: {
          ...session,
          participants: session.participants.map(p =>
            p.userId === userId ? { ...p, handRaised: !p.handRaised } : p
          )
        }
      };
    });
  };

  const toggleChatEnabled = (webinarId) => {
    setLiveSessions(prev => {
      const session = prev[webinarId];
      if (!session) return prev;
      
      return {
        ...prev,
        [webinarId]: {
          ...session,
          chatEnabled: !session.chatEnabled
        }
      };
    });
  };

  const updateHostControls = (webinarId, controls) => {
    setLiveSessions(prev => {
      const session = prev[webinarId];
      if (!session) return prev;
      
      return {
        ...prev,
        [webinarId]: {
          ...session,
          hostControls: {
            ...session.hostControls,
            ...controls
          }
        }
      };
    });
  };

  // Chat Management
  const sendChatMessage = (webinarId, message) => {
    setChatMessages(prev => ({
      ...prev,
      [webinarId]: [
        ...(prev[webinarId] || []),
        {
          id: Date.now().toString(),
          ...message,
          timestamp: new Date().toISOString()
        }
      ]
    }));
  };

  // Poll Management
  const createPoll = (webinarId, poll) => {
    const pollId = Date.now().toString();
    setPolls(prev => ({
      ...prev,
      [webinarId]: {
        ...(prev[webinarId] || {}),
        [pollId]: {
          id: pollId,
          ...poll,
          votes: {},
          createdAt: new Date().toISOString(),
          isActive: true
        }
      }
    }));
    return pollId;
  };

  const votePoll = (webinarId, pollId, userId, optionIndex) => {
    setPolls(prev => {
      const webinarPolls = prev[webinarId] || {};
      const poll = webinarPolls[pollId];
      if (!poll) return prev;
      
      return {
        ...prev,
        [webinarId]: {
          ...webinarPolls,
          [pollId]: {
            ...poll,
            votes: {
              ...poll.votes,
              [userId]: optionIndex
            }
          }
        }
      };
    });
  };

  const closePoll = (webinarId, pollId) => {
    setPolls(prev => {
      const webinarPolls = prev[webinarId] || {};
      const poll = webinarPolls[pollId];
      if (!poll) return prev;
      
      return {
        ...prev,
        [webinarId]: {
          ...webinarPolls,
          [pollId]: {
            ...poll,
            isActive: false
          }
        }
      };
    });
  };

  const getLiveSession = (webinarId) => liveSessions[webinarId] || null;
  const getChatMessages = (webinarId) => chatMessages[webinarId] || [];
  const getWebinarPolls = (webinarId) => polls[webinarId] || {};

  // Notification Management
  const addNotification = (notification) => {
    const newNotification = {
      ...notification,
      id: Date.now().toString() + Math.random(),
      createdAt: new Date().toISOString(),
      isRead: false
    };
    setNotifications(prev => [newNotification, ...prev]);
    return newNotification;
  };

  const markNotificationAsRead = (notificationId) => {
    setNotifications(prev =>
      prev.map(n => n.id === notificationId ? { ...n, isRead: true } : n)
    );
  };

  const markAllNotificationsAsRead = (userId) => {
    setNotifications(prev =>
      prev.map(n => n.userId === userId ? { ...n, isRead: true } : n)
    );
  };

  const deleteNotification = (notificationId) => {
    setNotifications(prev => prev.filter(n => n.id !== notificationId));
  };

  const clearAllNotifications = (userId) => {
    setNotifications(prev => prev.filter(n => n.userId !== userId));
  };

  const getUserNotifications = (userId) =>
    notifications.filter(n => n.userId === userId).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const getUnreadCount = (userId) =>
    notifications.filter(n => n.userId === userId && !n.isRead).length;

  // Exam Management
  const addExam = (exam) => {
    const newExam = {
      ...exam,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      createdBy: exam.createdBy || null // Track who created the exam
    };
    setExams(prev => [newExam, ...prev]);
    
    // Create notification for all users (students) about the new exam
    setTimeout(() => {
      users.filter(u => u.role === 'user').forEach(user => {
        addNotification({
          userId: user.id,
          type: 'new_exam',
          status: 'info',
          title: 'New Exam Available!',
          message: `${newExam.title} by ${newExam.instructor} has been added. Register now!`,
          examId: newExam.id
        });
      });
    }, 100);
    
    return newExam;
  };

  const updateExam = (id, updates) => {
    console.log('🔧 updateExam called:', { id, idType: typeof id, updates });
    setExams(prev => {
      const updated = prev.map(e => {
        // Handle both string and number IDs
        const match = e.id == id || e.id === id || String(e.id) === String(id);
        if (match) {
          console.log('✅ Found exam to update:', e.id, 'with status:', updates.status);
          return { ...e, ...updates, updatedAt: new Date().toISOString() };
        }
        return e;
      });
      console.log('📊 After update, exams:', updated.map(e => ({ id: e.id, status: e.status, title: e.title })));
      return updated;
    });
  };

  const deleteExam = (id) => {
    console.log('🗑️ deleteExam called:', { id, idType: typeof id });
    setExams(prev => {
      const filtered = prev.filter(e => {
        const match = e.id == id || e.id === id || String(e.id) === String(id);
        return !match;
      });
      console.log('📊 After delete, remaining exams:', filtered.length);
      return filtered;
    });
    // Also remove related exam results
    setExamResults(prev => prev.filter(r => {
      const match = r.examId == id || r.examId === id || String(r.examId) === String(id);
      return !match;
    }));
  };

  const getExamById = (id) => exams.find(e => String(e.id) === String(id));
  const getExamsByWebinar = (webinarId) => exams.filter(e => String(e.webinarId) === String(webinarId));

  // Exam Result Management
  const addExamResult = (examResult) => {
    const newExamResult = {
      ...examResult,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    setExamResults(prev => [newExamResult, ...prev]);
    
    // Create notification for the user who took the exam
    const exam = exams.find(e => String(e.id) === String(examResult.examId));
    if (exam) {
      setTimeout(() => {
        addNotification({
          userId: examResult.userId,
          type: 'exam_result',
          status: 'success',
          title: 'Exam Result Available!',
          message: `Your result for "${exam.title}" is now available. Check it out!`,
          examId: exam.id
        });
      }, 100);
    }
    
    return newExamResult;
  };

  const getExamResult = (id) => examResults.find(r => r.id === id);
  const getUserExamResults = (userId) => examResults.filter(r => r.userId === userId);
  const getExamResults = (examId) => examResults.filter(r => r.examId === examId);

  // Feedback Management
  const addFeedback = (feedback) => {
    const newFeedback = {
      ...feedback,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    setFeedbacks(prev => [newFeedback, ...prev]);
    
    // Create notification for the user who gave the feedback
    const webinar = webinars.find(w => String(w.id) === String(feedback.webinarId));
    if (webinar) {
      setTimeout(() => {
        addNotification({
          userId: feedback.userId,
          type: 'feedback',
          status: 'success',
          title: 'Feedback Submitted!',
          message: `Your feedback for "${webinar.title}" has been submitted. Thank you!`,
          webinarId: webinar.id
        });
      }, 100);
    }
    
    return newFeedback;
  };

  const updateFeedback = (id, updates) => {
    setFeedbacks(prev =>
      prev.map(f => f.id === id ? { ...f, ...updates } : f)
    );
  };

  const deleteFeedback = (id) => {
    setFeedbacks(prev => prev.filter(f => f.id !== id));
  };

  const getFeedbacksByWebinar = (webinarId) => feedbacks.filter(f => String(f.webinarId) === String(webinarId));
  const getFeedbacksByUser = (userId) => feedbacks.filter(f => f.userId === userId);
  const getFeedbacksByExam = (examId) => feedbacks.filter(f => String(f.examId) === String(examId));

  return (
    <DataContext.Provider
      value={{
        // Data
        webinars,
        users,
        registrations,
        resources,
        liveSessions,
        chatMessages,
        polls,
        notifications,
        exams,
        examResults,
        feedbacks,
        // Webinar CRUD
        addWebinar,
        updateWebinar,
        deleteWebinar,
        getWebinarById,
        // User CRUD
        addUser,
        updateUser,
        deleteUser,
        getUserById,
        // Registration CRUD
        addRegistration,
        updateRegistration,
        deleteRegistration,
        cancelRegistration,
        getRegistrationsByUser,
        getRegistrationsByWebinar,
        isUserRegistered,
        // Resource CRUD
        addResource,
        updateResource,
        deleteResource,
        getResourcesByWebinar,
        // Live Session Management
        startWebinar,
        endWebinar,
        joinSession,
        leaveSession,
        removeParticipant,
        toggleHandRaise,
        toggleChatEnabled,
        updateHostControls,
        getLiveSession,
        // Chat Management
        sendChatMessage,
        getChatMessages,
        // Poll Management
        createPoll,
        votePoll,
        closePoll,
        getWebinarPolls,
        // Notification Management
        addNotification,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        deleteNotification,
        clearAllNotifications,
        getUserNotifications,
        getUnreadCount,
        // Exam Management
        addExam,
        updateExam,
        deleteExam,
        getExamById,
        getExamsByWebinar,
        // Exam Result Management
        addExamResult,
        getExamResult,
        getUserExamResults,
        getExamResults,
        // Feedback Management
        addFeedback,
        updateFeedback,
        deleteFeedback,
        getFeedbacksByWebinar,
        getFeedbacksByUser,
        getFeedbacksByExam
      }}
    >
      {children}
    </DataContext.Provider>
  );
};