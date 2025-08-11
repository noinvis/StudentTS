import { memo, useState } from "react";
import StudentWrapper from "../student-wrapper/StudentWrapper";
import CreateStudent from "../create-student/CreateStudent";
import { NavLink } from "react-router-dom";
import logo from "../../assets/user.png";
import { IoIosAdd } from "react-icons/io";

interface IStudents {
  id: number;
  name: string;
  address: string;
  group: string;
  age: string;
}

const Home = () => {
  const [data, setData] = useState<IStudents[]>([]);

  const handleDelete = (id: number) => {
    setData((prev) => prev.filter((student) => student.id !== id));
  };

  return (
    <>
      <div className="Home">
        <header className="sticky top-0 h-[90px] bg-white z-10">
          <nav className="container flex justify-between items-center py-[10px]">
            <NavLink to={"/"}>
              <img className="w-[70px]" src={logo} alt="" />
            </NavLink>
            <ul className="flex items-center gap-[30px] text-[20px] font-medium max-[500px]:hidden">
              <li className="hover:cursor-pointer hover:text-[dodgerblue] duration-300">
                About
              </li>
              <li className="hover:cursor-pointer hover:text-[dodgerblue] duration-300">
                Contact
              </li>
              <li className="hover:cursor-pointer hover:text-[dodgerblue] duration-300">
                Cookie
              </li>
            </ul>
            <button className="bg-[dodgerblue] rounded-[10px] text-white hover:cursor-pointer border border-[dodgerblue] hover:bg-white hover:text-[dodgerblue] duration-300">
              <li className="flex gap-[2px] items-center py-[10px] px-[10px] font-medium">
                <IoIosAdd className="text-[30px]" />
                Create
              </li>
            </button>
          </nav>
        </header>
        <CreateStudent setData={setData} />
        <StudentWrapper data={data} handleDelete={handleDelete} />
        <footer className="h-[400px] bg-[dodgerblue] w-full flex justify-center">
          <div className="flex justify-between items-center container text-white max-[400px]:flex-col max-[400px]:justify-center">
            <p className="text-[30px]">Footer</p>
            <p className="text-[20px]">Lorem ipsum dolor sit amet.</p>
          </div>
        </footer>
      </div>
    </>
  );
};

export default memo(Home);
