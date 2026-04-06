import React, { useEffect, useState } from "react";
import UserCard from "../components/UserCard";

function Home() {

  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        console.log("====>", data);
      });
  }, []);

  return (
    <div>
      <h1>User Directory</h1>

      {users.map(user => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}

export default Home;