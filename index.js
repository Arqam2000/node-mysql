import express from 'express';
// import pool from './dbConfig.js';
import { createPost } from './src/controllers/post.controller.js';

const app = express();

app.use(express.json());

// user routes
import userRouter from './src/routes/user.routes.js';

app.use('/api/v1/users', userRouter);

// post routes
import postRouter from './src/routes/post.routes.js';
import router from './src/routes/check.routes.js';

app.use('/api/v1/posts', postRouter);

// app.get('/', async (req, res) => {
//   const connection = await pool.getConnection();

//   // const result = await connection.execute("CREATE TABLE Users (user_id int PRIMARY KEY, username VARCHAR(255), email VARCHAR(255) NOT NULL, password VARCHAR(255) NOT NULL, UNIQUE(email))")
//   // console.log(`result ${result}`)

//   const result2 = await connection.query("SELECT * from users")

//   console.log(result2)
//   res.status(200).send('Successfuly executed!');
// });
// app.get("/", (req, res) => {
//   res.status(200).json({
//     success: true,
//     message: "Server is running successfully..."
//   })
// })

app.use("/", router)

app.listen(3000, () => {
  console.log('listening on port *:3000');
});
