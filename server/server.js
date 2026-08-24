import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './configs/db.js';
import {inngest, functions} from './inngest/index.js'
import {serve} from 'inngest/express'
import { clerkMiddleware } from '@clerk/express'
import userRouter from './routes/userRoutes.js';
import postRouter from './routes/postRoutes.js';
import storyRouter from './routes/storyRoutes.js';
import messageRouter from './routes/messageRoutes.js';

const app = express();

await connectDB();

app.use(express.json());
app.use(cors());
app.use(clerkMiddleware());

app.get('/', (req, res)=> res.send('Server is running'))
app.use('/api/inngest', serve({client: inngest, functions}))
app.use('/api/user', userRouter)
app.use('/api/post', postRouter)
app.use('/api/story', storyRouter)
app.use('/api/message', messageRouter)

const PORT = process.env.PORT || 4000;

app.listen(PORT, ()=> console.log(`Server is running on port ${PORT}`))




// import express from "express";
// import cors from "cors";
// import "dotenv/config";

// import connectDB from "./configs/db.js";

// import { inngest, functions } from "./inngest/index.js";
// import { serve } from "inngest/express";

// import { clerkMiddleware } from "@clerk/express";

// import userRouter from "./routes/userRoutes.js";
// import postRouter from "./routes/postRoutes.js";
// import storyRouter from "./routes/storyRoutes.js";
// import messageRouter from "./routes/messageRoutes.js";

// const app = express();

// await connectDB();


// // ===============================
// // CORS
// // ===============================

// const allowedOrigins = [
//     "http://localhost:5173",
//     "https://socialmedia-ruby.vercel.app"
// ];

// app.use(
//     cors({
//         origin: function (origin, callback) {

//             // Allow requests without origin
//             // (Postman, server-to-server, etc.)
//             if (!origin) {
//                 return callback(null, true);
//             }

//             if (allowedOrigins.includes(origin)) {
//                 return callback(null, true);
//             }

//             return callback(new Error("Not allowed by CORS"));
//         },

//         methods: [
//             "GET",
//             "POST",
//             "PUT",
//             "PATCH",
//             "DELETE",
//             "OPTIONS"
//         ],

//         allowedHeaders: [
//             "Content-Type",
//             "Authorization"
//         ],

//         credentials: true
//     })
// );


// // Handle preflight requests
// app.options("*", cors());


// // ===============================
// // Middleware
// // ===============================

// app.use(express.json());

// app.use(clerkMiddleware());


// // ===============================
// // Routes
// // ===============================

// app.get("/", (req, res) => {
//     res.send("Server is running");
// });

// app.use(
//     "/api/inngest",
//     serve({
//         client: inngest,
//         functions
//     })
// );

// app.use("/api/user", userRouter);

// app.use("/api/post", postRouter);

// app.use("/api/story", storyRouter);

// app.use("/api/message", messageRouter);


// // ===============================
// // Server
// // ===============================

// const PORT = process.env.PORT || 4000;

// app.listen(PORT, () => {
//     console.log(`Server is running on port ${PORT}`);
// });