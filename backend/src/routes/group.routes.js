const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const c = require("../controllers/group.controller");

router.use(auth);
router.post("/", c.create);
router.get("/", c.getAll);

module.exports = router;
