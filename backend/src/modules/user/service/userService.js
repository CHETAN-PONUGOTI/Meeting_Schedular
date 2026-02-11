const User = require('../model/userModel');

class UserService {
  async createUser(data) {
    return await User.create(data);
  }

  async getUserById(id) {
    const user = await User.findById(id);
    if (!user) {
      const err = new Error('User not found');
      err.status = 404;
      throw err;
    }
    return user;
  }
}

module.exports = new UserService();