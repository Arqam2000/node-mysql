import pool from "../../dbConfig.js";

async function createPost(req, res) {
    const { title, content } = req.body;

    if (!title || !content) {
        return res.status(400).json({
            success: false,
            message: "Title and content are required",
        });
    }

    await pool.query("CREATE TABLE IF NOT EXISTS posts (post_id INT AUTO_INCREMENT PRIMARY KEY, title VARCHAR(255), content TEXT, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)")

    await pool.query(`INSERT INTO posts (title, content) VALUES (?, ?)`, [title, content])

    res.status(200).json({
        success: true,
        message: "Post created successfully",
    });
}

async function getPosts(req, res) {
    const result = await pool.query("SELECT * FROM posts");

    console.log("result", result);

    if (result[0].length === 0) {
        return res.status(404).json({
            success: false,
            message: "No posts found"
        });
    }

    res.status(200).json({
        success: true,
        message: "Posts retrieved successfully",
        totalPosts: result[0].length,
        data: result[0]
    });
}

async function getPostById(req, res) {
    const postId = req.params.id;

    if (!postId) {
        return res.status(400).json({
            success: false,
            message: "Post ID is required",
        });
    }

    const [rows] = await pool.query("SELECT * FROM posts WHERE post_id = ?", [postId]);

    if (rows.length === 0) {
        return res.status(404).json({
            success: false,
            message: "Post not found",
        });
    }

    res.status(200).json({
        success: true,
        message: "Post retrieved successfully",
        data: rows[0],
    });
}

async function updatePost(req, res) {
    const postId = req.params.id;
    const { title, content } = req.body;

    if (!postId || !title || !content) {
        return res.status(400).json({
            success: false,
            message: "Post ID, title, and content are required",
        });
    }

    const [result] = await pool.query("UPDATE posts SET title = ?, content = ? WHERE post_id = ?", [title, content, postId]);

    if (result.affectedRows === 0) {
        return res.status(404).json({
            success: false,
            message: "Post not found",
        });
    }

    res.status(200).json({
        success: true,
        message: "Post updated successfully",
    });
}

async function deletePost(req, res) {
    const postId = req.params.id;

    if (!postId) {
        return res.status(400).json({
            success: false,
            message: "Post ID is required",
        });
    }

    const [result] = await pool.query("DELETE FROM posts WHERE post_id = ?", [postId]);

    if (result.affectedRows === 0) {
        return res.status(404).json({
            success: false,
            message: "Post not found",
        });
    }

    res.status(200).json({
        success: true,
        message: "Post deleted successfully",
    });
}

export {
    createPost,
    getPosts,
    getPostById,
    updatePost,
    deletePost
}