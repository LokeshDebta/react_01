import React from "react";
import { Link } from "react-router-dom";

function UserCard({ user }) {

  if (!user) return null;

  return (
    <div>
      <h3>{user.name}</h3>
      <p>{user.email}</p>

      <Link to={`/user/${user.id}`}>
        View Profile
      </Link>
    </div>
  );
}

export default UserCard;