const express = require("express");
const {
  createPost,
  getPosts,
  getPost,
  getUserPosts,
  updatePost,
  deletePost,
} = require("../controllers/postController");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.get("/", getPosts);
router.get("/:id", getPost);
router.get("/user/me", protect, getUserPosts);
router.post("/", protect, createPost);
router.put("/:id", protect, updatePost);
router.delete("/:id", protect, deletePost);

module.exports = router;
