import React from "react";
import { useLoaderData, useNavigate } from "react-router";

const UserDetails = () => {
  const navigate = useNavigate();
  const user = useLoaderData();
  // console.log(user);
  const { name, website } = user;
  return (
    <div className="border p-4 flex flex-col">
      <h3>User Details Here</h3>
      <div className="flex-1">
        <h4 className="font-bold">{name}</h4>
        <p className="text-green-400">{website}</p>
      </div>
      <button onClick={() => navigate(-1)} className="border py-2 px-5 ">
        Go Back
      </button>
    </div>
  );
};

export default UserDetails;
