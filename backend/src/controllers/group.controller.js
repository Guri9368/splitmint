const groupService = require("../services/group.service");
const User = require("../models/User");

exports.create = async (req, res, next) => {
  try {
    // fetch actual user name
    const user = await User.findById(req.user.id);

    const group = await groupService.createGroup(
      {
        name: req.body.name,
        participants: [
          {
            name: user.name, // ✅ HUMAN NAME
          },
          ...(req.body.participants || [])
        ]
      },
      req.user.id
    );

    res.json(group);
  } catch (e) {
    next(e);
  }
};
exports.getAll = async (req, res, next) => {
  try {
    res.json(await groupService.getGroups(req.user.id));
  } catch (e) {
    next(e);
  }
};
