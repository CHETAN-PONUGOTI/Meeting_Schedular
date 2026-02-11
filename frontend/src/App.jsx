import React from 'react';
import MeetingForm from './components/Meeting/MeetingForm';
import MeetingList from './components/Meeting/MeetingList';
import { useMeetings } from './hooks/useMeetings';

function App() {
  const { meetings, createMeeting, deleteMeeting, loading } = useMeetings();

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            Kraftshala <span className="text-indigo-600">Scheduler</span>
          </h1>
          <p className="mt-3 text-lg text-gray-500">
            Internal Meeting Management System
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5">
            <MeetingForm onSubmit={createMeeting} />
          </div>
          
          <div className="lg:col-span-7">
            {loading ? (
              <div className="flex justify-center p-12">
                <div className="animate-pulse text-indigo-600 font-medium">Loading schedule...</div>
              </div>
            ) : (
              <MeetingList meetings={meetings} onDelete={deleteMeeting} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;