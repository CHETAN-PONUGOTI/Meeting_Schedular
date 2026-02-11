import { useState, useEffect, useCallback } from 'react';
import api from '../services/api';

export const useMeetings = () => {
  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchMeetings = useCallback(async () => {
    setLoading(true);
    try {
      const response = await api.get('/meetings');
      setMeetings(response.data.data);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch meetings');
    } finally {
      setLoading(false);
    }
  }, []);

  const createMeeting = async (meetingData) => {
    try {
      const response = await api.post('/meetings', meetingData);
      await fetchMeetings();
      return { success: true, data: response.data };
    } catch (err) {
      return { 
        success: false, 
        message: err.response?.data?.message || 'Error creating meeting' 
      };
    }
  };

  const deleteMeeting = async (id) => {
    try {
      await api.delete(`/meetings/${id}`);
      setMeetings(prev => prev.filter(m => m._id !== id));
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  useEffect(() => {
    fetchMeetings();
  }, [fetchMeetings]);

  return { meetings, loading, error, createMeeting, deleteMeeting };
};