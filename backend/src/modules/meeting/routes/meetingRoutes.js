const express = require('express');
const router = express.Router();
const meetingController = require('../index/meetingController');

router.post('/', meetingController.createMeeting);
router.get('/', meetingController.getMeetings);
router.get('/:id', meetingController.getMeetingById);
router.delete('/:id', meetingController.deleteMeeting);

module.exports = router;