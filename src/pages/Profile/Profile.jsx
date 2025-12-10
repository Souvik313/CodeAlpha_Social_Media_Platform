import { useState, useRef } from "react";
import { useNavigate , useParams } from "react-router-dom";
import axios from "axios";
import {useFetchPosts} from "../../hooks/useFetchPosts.js";
import {fetchUser} from "../../hooks/useFetchUser.js";
import {useFetchFollowers} from "../../hooks/useFetchFollowers.js";
import { useFetchFollowing } from "../../hooks/useFetchFollowing.js";
import nav_icon from "../../assets/nav_icon.png"; // fallback icon
import './Profile.css';
const API_URL = "http://localhost:5000";

const Profile = () => {
  const navigate = useNavigate();
  const { userId } = useParams(); // get user ID from URL
  const loggedInUserId = localStorage.getItem("userId"); // logged-in user ID

  const { posts, loading, error } = useFetchPosts(`/posts/${userId}`);
  const { userData, loadingUser, errorFetchUser } = fetchUser(`/user/${userId}`);
  const { followerData, numFollowers, loadingFollowers, errorFollowers } = useFetchFollowers(`/followers/${userId}`);
  const { followingData, numFollowing, loadingFollowing, errorFetchingFollowing } = useFetchFollowing(`/following/${userId}`);

  const fileInputRef = useRef(null);
  const [newProfilePic, setNewProfilePic] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [saving, setSaving] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    navigate("/login");
  };

  const openFileChooser = () => fileInputRef.current.click();

  const onFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setNewProfilePic(URL.createObjectURL(file)); // live preview
    }
  };

  const saveProfilePicture = async () => {
    if (!selectedFile) return;
    setSaving(true);

    try {
      const { data: sigData } = await axios.get(`${API_URL}/api/v1/cloudinary/signature`);

      const formData = new FormData();
      formData.append("file", selectedFile);
      formData.append("api_key", sigData.apiKey);
      formData.append("timestamp", sigData.timestamp);
      formData.append("signature", sigData.signature);
      formData.append("folder", sigData.folder);
      formData.append("upload_preset", sigData.uploadPreset);

      const cloudRes = await axios.post(
        `https://api.cloudinary.com/v1_1/${sigData.cloudName}/image/upload`,
        formData
      );

      await axios.patch(
        `${API_URL}/api/v1/users/update/${userId}`,
        { profilePicture: cloudRes.data.secure_url },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );

      setNewProfilePic(cloudRes.data.secure_url);
      setSelectedFile(null);
      alert("Profile picture updated!");
    } catch (err) {
      console.error("UPLOAD ERROR:", err.response?.data || err);
      alert("Failed to upload profile picture!");
    } finally {
      setSaving(false);
    }
  };

  const cancelChange = () => {
    setNewProfilePic(null);
    setSelectedFile(null);
  };

  const username = userData?.name || "User";
  const email = userData?.email || "";
  const profilePicture = newProfilePic || userData?.profilePicture || nav_icon;
  const userBio = userData?.bio || "";
  const joinedDate = userData ? new Date(userData.createdAt).toLocaleDateString() : "";

  if (loading || loadingUser || loadingFollowers) return <div>Loading...</div>;
  if (errorFetchUser) return <div>Error loading user profile!</div>;
  if (error) return <div>Error loading posts!</div>;
  if (errorFollowers) return <div>Error loading followers!</div>;

  return (
    <div className="user-details">
      <div className="profile-header">
        <img src={profilePicture} alt="profile-picture" className="profile-picture" />

        <h2 className="name">{username}</h2>

        {loggedInUserId === userId && (
          <button className="change-profile-pic" onClick={openFileChooser}>
            Change profile picture
          </button>
        )}

        <input
          type="file"
          ref={fileInputRef}
          style={{ display: "none" }}
          accept="image/*"
          onChange={onFileChange}
        />

        {selectedFile && loggedInUserId === userId && (
          <div className="profile-pic-actions">
            <button className="save-profile-btn" onClick={saveProfilePicture} disabled={saving}>
              {saving ? "Saving..." : "Save"}
            </button>
            <button className="cancel-profile-btn" onClick={cancelChange}>
              Cancel
            </button>
          </div>
        )}

        {loggedInUserId === userId && (
          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        )}

        <p className="user-email">{email}</p>
        <p className="user-bio">{userBio}</p>
        <p className="num-posts">{posts?.length > 0 ? `${posts.length} posts` : "No posts yet."}</p>
        <p className="num-followers">{numFollowers} followers</p>
        <p className="num-following">{numFollowing} following</p>
        <p className="joined-on">Joined on: {joinedDate}</p>
      </div>

      <div className="posts-container">
        <h3 className="posts-heading">Posts</h3>
        <hr className="posts-divider" />
        {posts?.length > 0 ? (
          posts.map((post) => (
            <div key={post._id} className="post-card">
              <p className="post-content">{post.content}</p>
              {post.media && <img src={post.media} alt="post-media" className="post-media" />}
              <p className="post-date">Posted on: {new Date(post.createdAt).toLocaleDateString()}</p>
            </div>
          ))
        ) : (
          <p>No posts have been made yet.</p>
        )}

        {loggedInUserId === userId && (
          <button className="create-post-btn" onClick={() => navigate("/create-post")}>
            + Create Post
          </button>
        )}
      </div>

    </div>
  );
};

export default Profile;

