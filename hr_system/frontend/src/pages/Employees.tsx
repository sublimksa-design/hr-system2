import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Employees(){
  const [list, setList] = useState<any[]>([]);
  useEffect(()=>{
    axios.get(import.meta.env.VITE_API_BASE_URL + '/employees')
      .then(r=> setList(r.data))
      .catch(()=>{});
  },[]);

  return (
    <div className='p-6'>
      <h1 className='text-2xl mb-4'>الموظفين</h1>
      <table className='w-full'>
        <thead><tr><th>رقم</th><th>الاسم</th><th>الراتب</th></tr></thead>
        <tbody>
          {list.map(e=> (
            <tr key={e.id}><td>{e.empNumber}</td><td>{e.firstName} {e.lastName}</td><td>{e.baseSalary}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
