import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function UserProfile() {

  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => res.json())
      .then(data => setUser(data));
  }, [id]);

  if (!user) return <p>Loading...</p>;

  return (
    <div>
      <h1>{user.name}</h1>

      <p><b>Email:</b> {user.email}</p>
      <p><b>Phone:</b> {user.phone}</p>
      <p><b>Website:</b> {user.website}</p>

      <h3>Address</h3>
      <p>
        {user.address.street}, {user.address.city}
      </p>

      <h3>Company</h3>
      <p>{user.company.name}</p>
    </div>
  );
}

export default UserProfile;