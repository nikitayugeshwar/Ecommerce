import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";

const Users = () => {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    const fetchUsers = async () => {
      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/users"
      );
      setUsers(response.data);
    };
    fetchUsers();
  }, []);
  console.log(users);
  return (
    <div>
      {users.map((item) => {
        return (
          <div key={item.id}>
            {item.name}, {item.email}
          </div>
        );
      })}
    </div>
  );
};

export default Users;
