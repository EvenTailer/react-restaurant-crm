import React from "react";
import { useGetEmployeesQuery } from '../../store/api/apiSlice';

const EmployeesPage = () => {
    const {data,isLoading} = useGetEmployeesQuery();
    console.log(data);
    

    if (isLoading) return <div>Loading employees</div>
    // return lists a employees
    return (
        <div>
            <h2>Lists employees</h2>
            <ul>
                {data?.users?.map((emp)=>{
                   return <li key={emp.id}>{emp.firstName} {emp.lastName} - {emp.company?.title}</li>
                })}
            </ul>
        </div>
    )

}
export default EmployeesPage;