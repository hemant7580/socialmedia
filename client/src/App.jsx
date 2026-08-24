import React, { useRef } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Login from "./pages/Login";
import Feed from "./pages/Feed";
import Messages from "./pages/Messages";
import ChatBox from "./pages/ChatBox";
import Connections from "./pages/Connections";
import Discover from "./pages/Discover";
import Profile from "./pages/Profile";
import CreatePost from "./pages/CreatePost";
import { useUser, useAuth } from "@clerk/react";
import Layout from "./pages/Layout";
import toast, { Toaster } from 'react-hot-toast'
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchUser } from "./features/user/userSlice.js";
import { fetchConnections } from "./features/connections/connectionsSlice.js";
import { addMessage } from "./features/messages/messagesSlice.js";
import Notification from "./components/Notification.jsx";


const App = () => {
  const { user } = useUser()
  const { getToken } = useAuth()
  const { pathname } = useLocation()
  const pathnameRef = useRef(pathname)
  const dispatch = useDispatch()

  useEffect(() => {
    const fetchData = async () => {
      if (user) {
        const token = await getToken()
        if (!token) {
          console.log("Clerk token not available");
          return;
        }
        dispatch(fetchUser(token))
        dispatch(fetchConnections(token))
      }
    }
    fetchData()

  }, [user, getToken, dispatch])

  useEffect(() => {
    pathnameRef.current = pathname
  }, [pathname])

  useEffect(() => {
    if (user) {
      const eventSource = new EventSource(import.meta.env.VITE_BASEURL + '/api/message/' + user.id);

      eventSource.onmessage = (event) => {
        const message = JSON.parse(event.data)

        if (pathnameRef.current === ('/messages/' + message.from_user_id._id)) {
          dispatch(addMessage(message))
        } else {
          toast.custom((t) => (
            <Notification t={t} message={message} />
          ), { position: "bottom-right" })
        }
      }
      return () => {
        eventSource.close()
      }
    }
  }, [user, dispatch])

  return (
    <>
      <Toaster />
      <Routes>
        <Route path="/" element={!user ? <Login /> : <Layout />}>
          <Route index element={<Feed />} />
          <Route path="messages" element={<Messages />} />
          <Route path="messages/:userId" element={<ChatBox />} />
          <Route path="connections" element={<Connections />} />
          <Route path="discover" element={<Discover />} />
          <Route path="profile" element={<Profile />} />
          <Route path="profile/:profileId" element={<Profile />} />
          <Route path="create-post" element={<CreatePost />} />

        </Route>
      </Routes>
    </>
  )
}

export default App




// import React from "react";
// import { Route, Routes } from "react-router-dom";
// import { SignIn, SignUp } from "@clerk/react";

// import Login from "./pages/Login";
// import Feed from "./pages/Feed";
// import Messages from "./pages/Messages";
// import ChatBox from "./pages/ChatBox";
// import Connections from "./pages/Connections";
// import Discover from "./pages/Discover";
// import Profile from "./pages/Profile";
// import CreatePost from "./pages/CreatePost";

// const App = () => {
//   return (
//     <Routes>

//       {/* Clerk Sign In */}
//       <Route
//         path="/sign-in/*"
//         element={<SignIn />}
//       />

//       {/* Clerk Sign Up */}
//       <Route
//         path="/sign-up/*"
//         element={<SignUp />}
//       />

//       {/* Main App */}
//       <Route path="/" element={<Login />}>
//         <Route index element={<Feed />} />
//         <Route path="messages" element={<Messages />} />
//         <Route path="messages/:userId" element={<ChatBox />} />
//         <Route path="connections" element={<Connections />} />
//         <Route path="discover" element={<Discover />} />
//         <Route path="profile" element={<Profile />} />
//         <Route path="profile/:profileId" element={<Profile />} />
//         <Route path="create-post" element={<CreatePost />} />
//       </Route>

//     </Routes>
//   );
// };

// export default App;