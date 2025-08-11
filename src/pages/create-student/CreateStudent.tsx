
import { memo, useState, type ChangeEvent, type Dispatch, type FC, type FormEvent, type SetStateAction } from 'react';

interface IStudents {
  id: number;
  name: string;
  address: string;
  group: string;
  age: string; 
}

const initialState: IStudents = {
  id: 0,
  name: "",
  address: "",
  group: "",
  age: ""
}

interface Props {
  setData: Dispatch<SetStateAction<IStudents[]>>;
}

const CreateStudent: FC<Props> = ({ setData }) => {
  const [formData, setFormData] = useState<IStudents>(initialState);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const newData: IStudents = {
      ...formData,
      id: Date.now()
    };
    setData(prev => [...prev, newData]);
    setFormData(initialState);
  };

  return (
    <div className="StudentForm">
      <div className='container flex justify-center'>
        <form onSubmit={handleSubmit} className='w-[400px] shadow-2xl p-[1rem] mt-[30px] rounded-[30px] flex flex-col gap-[10px]'>
          <p className='text-[24px] mx-auto mt-[10px]'>Create Student</p>
          <input
            name="name" 
            className='w-full outline-0 border indent-2 rounded-2xl border-[#999] py-[5px] focus:border-[dodgerblue]'
            value={formData.name}
            onChange={handleChange}
            type="text"
            required
            placeholder="Enter Name"
          />
          <input
            name="address"
            className='w-full outline-0 border indent-2 rounded-2xl border-[#999] py-[5px] focus:border-[dodgerblue]'
            value={formData.address}
            onChange={handleChange}
            type="text"
            required
            placeholder="Enter Address"
          />
          <input
            name="group"
            className='w-full outline-0 border indent-2 rounded-2xl border-[#999] py-[5px] focus:border-[dodgerblue]'
            value={formData.group}
            onChange={handleChange}
            type="text"
            required
            placeholder="Enter Group"
          />
          <input
            name="age"
            className='w-full outline-0 border indent-2 rounded-2xl border-[#999] py-[5px] focus:border-[dodgerblue]'
            value={formData.age}
            onChange={handleChange}
            type="text"
            required
            placeholder="Enter Age"
          />
          <button type="submit" className='w-full bg-[dodgerblue] text-white rounded-[30px] py-[10px] hover:bg-white border border-[dodgerblue] hover:text-[dodgerblue] duration-300'>Submit</button>
        </form>
      </div>
    </div>
  );
};

export default memo(CreateStudent);
