const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const c = require("../controllers/balance.controller");

router.use(auth);
router.get("/:groupId", c.getBalance);

module.exports = router;
