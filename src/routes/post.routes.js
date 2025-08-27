import express from 'express';
import { createPost, getPosts, getPostById, updatePost, deletePost } from '../controllers/post.controller.js';
const router = express.Router();

// Route to create a new post
router.route('/create').post(createPost);
// Route to get all posts
router.route('/get-posts').get(getPosts);
// Route to get a post by ID
router.route('/get-post/:id').get(getPostById);
// Route to update a post by ID
router.route('/update-post/:id').patch(updatePost);
// Route to delete a post by ID
router.route('/delete-post/:id').delete(deletePost);

export default router;