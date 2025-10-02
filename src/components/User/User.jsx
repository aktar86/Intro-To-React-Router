import React, { Suspense, useState } from "react";
import { Link, useNavigate } from "react-router";
import UserDetails2 from "../UserDetails2/UserDetails2";

const User = ({ user }) => {
  const [showInfo, setShowInfo] = useState(false)
  const navigate = useNavigate();
  const { id, name, username, email, phone, company } = user;
  // console.log(company.name);

  const userPromise = fetch(`https://jsonplaceholder.typicode.com/users/${id}`).then(res => res.json())

  return (
    <div className="bg-red-100 p-2 flex flex-col ">
      <h2 className="font-bold text-xl">{name}</h2>
      <div className="flex-1 mb-2">
        <p>User Name: {username}</p>
        <p>Email: {email}</p>
        <p>Email: {company.name}</p>
        <p>Phone: {phone}</p>
      </div>
      <div className="flex justify-between">
        <Link to={`/users/${id}`}>
        <button className="border p-2 cursor-pointer">ShowDetails</button>
      </Link>
{/* className="border p-2 cursor-pointer ml-7" */}
      <button 
      onClick={() => setShowInfo(!showInfo)}
      className="border p-2 cursor-pointer"
      >{showInfo? 'Hide': 'Show'} info</button>


      </div>
            <div>
        {
          showInfo && <Suspense fallback={<span>Loading Data...</span>}>
            <UserDetails2 userPromise={userPromise}></UserDetails2>
          </Suspense>
        }
      </div>
    </div>
  );
};

export default User;
