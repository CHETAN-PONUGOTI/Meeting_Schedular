const meetingService = require('../service/meetingService');

exports.createMeeting = async (req, res, next) => {
  try {
    const meeting = await meetingService.createMeeting(req.body);
    res.status(201).json({ success: true, data: meeting });
  } catch (err) {
    next(err);
  }
};

exports.getMeetings = async (req, res, next) => {
  try {
    const meetings = await meetingService.getAllMeetings(req.query);
    res.status(200).json({ success: true, data: meetings });
  } catch (err) {
    next(err);
  }
};

exports.getMeetingById = async (req, res, next) => {
  try {
    const meeting = await meetingService.getMeetingById(req.params.id);
    res.status(200).json({ success: true, data: meeting });
  } catch (err) {
    next(err);
  }
};

exports.deleteMeeting = async (req, res, next) => {
  try {
    await meetingService.deleteMeeting(req.params.id);
    res.status(200).json({ success: true, message: 'Meeting deleted' });
  } catch (err) {
    next(err);
  }
};