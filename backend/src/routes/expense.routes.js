const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const c = require("../controllers/expense.controller");

router.use(auth);
router.post("/", c.add);

module.exports = router;
