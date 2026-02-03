const Group = require("../models/Group");

exports.createGroup = (data, userId) => {
  return Group.create({
    name: data.name,
    owner: userId,
    participants: [
      {
        name: data.ownerName || "You",
      },
      ...(data.participants || [])
    ].slice(0, 4) // max 1 primary + 3 others
  });
};


exports.getGroups = (userId) => {
  return Group.find({ owner: userId });
};

exports.updateGroup = (id, data) => {
  return Group.findByIdAndUpdate(id, data, { new: true });
};

exports.deleteGroup = (id) => {
  return Group.findByIdAndDelete(id);
};
