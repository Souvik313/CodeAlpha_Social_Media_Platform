# Vibely - Social Media Application

A full-stack social media platform built with **React**, **Node.js**, and **MongoDB**. Users can create posts, share media, save favorite posts, and build their social profiles.

## 🌟 Features

### User Management
- 🔐 **Authentication** - Secure JWT-based login and registration
- 👤 **User Profiles** - Create and edit user profiles with profile pictures
- 🔍 **User Discovery** - Browse all users and view their profiles

### Posts & Content
- ✏️ **Create Posts** - Share text and media (images/videos)
- 🏠 **Home Feed** - Browse posts from all users
- 📸 **Media Support** - Upload and display images and videos
- 💾 **Save Posts** - Bookmark favorite posts for later
- 🗑️ **Delete Posts** - Remove your own posts

### User Experience
- 📱 **Responsive Design** - Optimized for desktop and mobile
- 🔍 **Search** - Search functionality for posts
- 🎨 **Clean UI** - Modern and intuitive interface
- ⚡ **Fast Performance** - Built with Vite for optimal speed

## 📋 Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router v6** - Client-side routing
- **Axios** - HTTP client
- **CSS3** - Styling

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **Multer** - File upload handling
- **Bcrypt** - Password hashing

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or Atlas)

### Installation

#### 1. Clone the Repository

```bash
git clone <repo-url>
cd Social_App
```

#### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in the `server` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/vibely
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
```

Start the backend server:

```bash
npm run dev
```

#### 3. Frontend Setup

```bash
cd ../client
npm install
```

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Building for Production

**Frontend:**
```bash
cd client
npm run build
npm run preview
```

**Backend:**
```bash
cd server
npm run build
```

## 📁 Project Structure

```
Social_App/
├── client/                    # React frontend
│   ├── src/
│   │   ├── components/        # Reusable components
│   │   │   ├── Navbar/
│   │   │   ├── Sidebar/
│   │   │   ├── PostCard/
│   │   │   └── Footer/
│   │   ├── pages/             # Page components
│   │   │   ├── Home/
│   │   │   ├── Profile/
│   │   │   ├── CreatePost/
│   │   │   ├── SavedPosts/
│   │   │   ├── Login/
│   │   │   └── Register/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── server/                    # Node.js backend
    ├── models/                # MongoDB schemas
    ├── controllers/           # Route handlers
    ├── routes/                # API routes
    ├── middleware/            # Custom middleware
    ├── config/                # Configuration files
    ├── server.js              # Entry point
    └── package.json
```

## 🔗 API Routes

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - User login

### Users
- `GET /api/v1/users/users` - Get all users
- `GET /api/v1/users/user/:id` - Get user by ID
- `PATCH /api/v1/users/update/:id` - Update user profile (with profile picture)
- `GET /api/v1/users/saved-posts` - Get saved posts
- `POST /api/v1/users/save/:id` - Save a post
- `DELETE /api/v1/users/unsave/:id` - Remove from saved posts

### Posts
- `GET /api/v1/posts` - Get all posts
- `GET /api/v1/posts/:id` - Get post by ID
- `POST /api/v1/posts/create` - Create new post
- `DELETE /api/v1/posts/:id` - Delete post

## 🔐 Authentication

The app uses JWT tokens for authentication:

**Storage:**
- `token` - JWT authentication token (stored in localStorage)
- `userId` - Current user ID (stored in localStorage)

**Protected Routes:**
- All routes requiring authentication use the `authorize` middleware
- Token is sent in the `Authorization` header: `Bearer <token>`

## 📖 Frontend Routes

| Path | Component | Description |
|------|-----------|-------------|
| `/` | Home | Main feed with all posts |
| `/register` | Register | User registration |
| `/login` | Login | User login |
| `/profile/:userId` | Profile | User profile page |
| `/post/:postId` | PostCard | Single post detail |
| `/create-post` | CreatePost | Create new post |
| `/saved-posts` | SavedPosts | View saved posts |

## 🎯 Key Components

### Navbar
- Navigation with project branding
- Search bar for posts
- Links to main routes
- Integrated sidebar for mobile navigation

### Sidebar
- Mobile-friendly navigation toggle
- Links to Home, Profile, Create Post, Saved Posts
- Authentication links (Login/Register or Logout)
- Responsive design with hamburger menu

### SavedPosts
- Display all user-saved posts
- Remove posts from saved list
- Click to view post details
- Loading and error states

### CreatePost
- Text caption input
- Media upload (images/videos)
- Form validation
- Success feedback

## 🐛 Common Issues

### CORS Errors
- Ensure backend is running on `http://localhost:5000`
- Check CORS configuration in Express server

### MongoDB Connection
- Verify MongoDB is running locally or Atlas connection string is correct
- Check `MONGODB_URI` in `.env` file

### File Upload Issues
- Ensure Multer is configured correctly
- Check file size limits
- Verify upload directory exists

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/YourFeature`)
3. Commit changes (`git commit -m 'Add YourFeature'`)
4. Push to branch (`git push origin feature/YourFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 💬 Support

For issues, questions, or suggestions, please create an issue in the repository.

## 📞 Contact

For more information, visit the project repository or contact the development team.

---

**Happy Coding! 🚀**