import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Dashboard(){
  const [stats, setStats] = useState<any>({});
  useEffect(()=>{
    axios.get(import.meta.env.VITE_API_BASE_URL + '/employees')
      .then(r=> setStats({ totalEmployees: r.data.length }))
      .catch(()=>{});
  },[]);

  return (
    <div className='p-6'>
      <h1 className='text-2xl mb-4'>لوحة التحكم</h1>
      <div>إجمالي الموظفين: {stats.totalEmployees ?? 0}</div>
    </div>
  )
}
