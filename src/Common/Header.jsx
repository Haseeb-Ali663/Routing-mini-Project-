import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <div>
      <h1 className='text-center text-6xl py-2.5 font-bold'>Header Part</h1>
      <nav className='w-[100%]'>
        <ul className='list-none flex gap-[20px] justify-center m-0 p-0'>
          <li>
            <Link to={"/"}>Home</Link>
          </li>

          <li>
            <Link to={"/about"}>About</Link>
          </li>
          <li>
            <Link to={"/courses"}>Courses</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
