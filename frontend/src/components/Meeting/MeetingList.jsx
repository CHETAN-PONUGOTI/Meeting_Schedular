// src/components/Meeting/MeetingList.jsx
import React from 'react';
import { Trash2, Clock, Calendar, User } from 'lucide-react';
import { formatDateTime } from '../../utils/formatters';

const MeetingList = ({ meetings, onDelete }) => {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Your Schedule</h2>
      {meetings.length === 0 ? (
        <div className="text-center py-10 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
          <p className="text-gray-500">No meetings scheduled yet.</p>
        </div>
      ) : (
        meetings.map((meeting) => (
          <div key={meeting._id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center hover:border-indigo-300 transition-all">
            <div className="flex flex-col gap-1">
              <h3 className="font-bold text-gray-900 capitalize">{meeting.title}</h3>
              <div className="flex items-center gap-3 text-sm text-gray-500 mt-1">
                {/* NEW: Displays the User's Name */}
                <span className="flex items-center gap-1 font-medium text-indigo-600">
                  <User size={14}/> {meeting.userId?.name || 'Guest User'}
                </span>
                <span className="text-gray-300">|</span>
                <span className="flex items-center gap-1">
                  <Calendar size={14}/> {formatDateTime(meeting.startTime)}
                </span>
              </div>
            </div>
            <button 
              onClick={() => onDelete(meeting._id)}
              className="text-red-400 hover:text-red-600 p-2 hover:bg-red-50 rounded-full transition-colors"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default MeetingList;