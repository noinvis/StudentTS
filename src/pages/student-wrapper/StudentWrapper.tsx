import { memo, type FC } from 'react';

interface Props {
  data: IStudents[];
  handleDelete: (id: number) => void;
}
interface IStudents {
  id: number;
  name: string;
  address: string;
  group: string;
  age: string;
}


const StudentWrapper: FC<Props> = ({ data, handleDelete }) => {
  return (
    <div className="StudentWrapper">
      {data.length === 0 ? (
        <div className='h-[40vh] flex justify-center items-center'>
            <p className='text-[30px]'>No data</p>
        </div>
      ) : (
        <div className='container grid grid-cols-4 gap-[30px] py-[60px] max-[900px]:grid-cols-3 max-[830px]:grid-cols-2 max-[550px]:grid-cols-1'>
            {data.map((item) => (
                <div key={item.id} className="shadow-xl p-[1rem] flex flex-col gap-[10px]">
                    <p>Fullname: {item.name}</p>
                    <p>Age: {item.age} years old</p>
                    <p>Address: {item.address}</p>
                    <p>Group: {item.group}</p>
                    <button onClick={() => handleDelete(item.id)} className="w-full bg-[dodgerblue] text-white rounded-2xl py-[6px] hover:bg-white border border-[dodgerblue] hover:text-[dodgerblue] duration-300">Delete</button>
                </div>
            ))}
        </div>
      )}
    </div>
  );
};

export default memo(StudentWrapper);