const Meeting = require('../model/meetingModel');

class MeetingService {
  async createMeeting(data) {
    const { startTime, endTime, userId } = data;
    const sDate = new Date(startTime);
    const eDate = new Date(endTime);

    if (sDate >= eDate) {
      const err = new Error('startTime must be before endTime');
      err.status = 400;
      throw err;
    }

    // Business Rule: existing.start < new.end AND existing.end > new.start
    const conflict = await Meeting.findOne({
      userId,
      startTime: { $lt: eDate },
      endTime: { $gt: sDate }
    });

    if (conflict) {
      const err = new Error('Time slot already booked');
      err.status = 400;
      throw err;
    }

    return await Meeting.create(data);
  }

 async getAllMeetings(filter = {}) {
  return await Meeting.find(filter).populate('userId');
}

  async getMeetingById(id) {
    return await Meeting.findById(id);
  }

  async deleteMeeting(id) {
    return await Meeting.findByIdAndDelete(id);
  }
}

module.exports = new MeetingService();