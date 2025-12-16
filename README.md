# QuickChat

A minimal chat application with real-time messaging using Node.js, WebSocket, and MongoDB Atlas.

## Features

- 🔐 User authentication (username-based)
- 💬 Real-time messaging with WebSocket
- 👥 Private chat functionality
- 👥 Group chat support
- 📝 Typing indicators
- 🟢 Online/offline status
- 💾 Persistent message storage in MongoDB Atlas
- 📱 Responsive chat UI

## Tech Stack

- **Backend**: Node.js, Express.js
- **Real-time**: WebSocket (ws)
- **Database**: MongoDB Atlas
- **Frontend**: Vanilla JavaScript, HTML5, CSS3

## Project Structure

```
quickchat/
├── classes/
│   ├── UserManager.js      # User operations
│   ├── ChatManager.js      # Chat operations
│   ├── MessageManager.js   # Message operations
│   └── index.js
├── config/
│   └── database.js         # MongoDB connection
├── models/
│   ├── User.js             # User schema
│   ├── Chat.js             # Chat schema
│   ├── Message.js          # Message schema
│   └── index.js
├── public/
│   ├── css/
│   │   └── style.css       # Styles
│   ├── js/
│   │   └── app.js          # Frontend app
│   └── index.html          # Main HTML
├── .env                    # Environment variables
├── .env.example            # Example env file
├── package.json
├── server.js               # Main server
└── README.md
```

## Setup Instructions

### 1. MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free account or sign in
3. Create a new cluster (free tier available)
4. Create a database user with password
5. Add your IP address to the whitelist (or allow all IPs: 0.0.0.0/0)
6. Get your connection string

### 2. Configure Environment

Edit the `.env` file with your MongoDB connection string:

```env
MONGODB_URI=mongodb+srv://your-username:your-password@cluster0.xxxxx.mongodb.net/quickchat?retryWrites=true&w=majority
PORT=3000
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Server

```bash
npm start
```

Or for development with auto-reload:

```bash
npm run dev
```

### 5. Test the Application

1. Open http://localhost:3000 in your browser
2. Enter a username and display name to login
3. Open another browser tab (or incognito window)
4. Login with a different username
5. Click the "New Chat" icon to start a conversation
6. Select the other user and start messaging!

## Real-time Features Demo

### Messaging
- Messages are delivered instantly via WebSocket
- Messages are stored in MongoDB for persistence

### Typing Indicator
- Shows when other user is typing
- Automatically clears after 2 seconds of inactivity

### Online Status
- Green dot indicates online users
- Status updates in real-time when users connect/disconnect

## API Endpoints

### REST
- `GET /` - Serve the web application
- `GET /api/health` - Health check endpoint

### WebSocket Messages

**Client → Server:**
- `auth` - Authenticate user
- `get_users` - Get all users
- `start_chat` - Start a new chat
- `get_messages` - Get chat messages
- `send_message` - Send a message
- `typing` - Send typing indicator
- `mark_read` - Mark messages as read

**Server → Client:**
- `auth_success` - Authentication successful
- `users_list` - List of users
- `chat_started` - New chat created
- `new_chat` - Notify of new chat
- `messages` - Chat messages
- `new_message` - New message received
- `typing` - Typing indicator
- `user_status` - User online/offline status

## Screenshots

The application features a dark theme with:
- Left sidebar for chat list
- Right panel for active conversation
- Modal for starting new chats
- Real-time message updates

## License

MIT
