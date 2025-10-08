"use client";
import axios from "axios";
import { useEffect, useState } from "react";

export default function Home() {
  const [userData, setUserData] = useState();
  const [empData, setEmpData] = useState();

  async function userHandleClick() {
    try {
      const url = "api/users";
      const { data } = await axios.get(url);
      setUserData(data);
    } catch (error) {
      alert(error);
    } finally {
      console.log("Your request is successfully served");
    }
  }

  async function empHandleClick() {
    try {
      const url = "api/emp";
      const { data } = await axios.get(url);
      setEmpData(data);
    } catch (error) {
      alert(error);
    } finally {
      console.log("your request successfully served");
    }
  }

  return (
    <div>
      <div className="w-full h-[100vh] flex flex-col items-center justify-center ">
        <button
          onClick={userHandleClick}
          className="px-5 py-2 border rounded-md border-white my-10 cursor-pointer"
        >
          Show Users
        </button>
        <br />
        <button
          onClick={empHandleClick}
          className="px-5 py-2 border rounded-md border-white  cursor-pointer"
        >
          Show Employees
        </button>
        <div>{JSON.stringify(userData, null, 4)}</div>
        <div>{JSON.stringify(empData, null, 5)}</div>
      </div>
    </div>
  );
}
