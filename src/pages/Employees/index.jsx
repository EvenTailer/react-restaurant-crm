import React from "react";
import { useNavigate } from "react-router-dom";
import { useGetEmployeesQuery } from '../../store/api/apiSlice';
import './employees.scss';

const EmployeesPage = () => {
    const {data,isLoading} = useGetEmployeesQuery();
    // console.log(data);    
    const navigate = useNavigate();   
    if (isLoading) return <div>Loading employees</div>
    const handleEmployeeClick = (userId) =>{
        navigate(`/employee/${userId}`)
    }
    return (
        <div className="lists-employees">
            <h2>Lists employees</h2>
            <div className="container-employees">
                {data.users.map((user)=>{
                    //  console.log(user);
                     
                    return <div key={user.id} 
                                className="employee-wrapper"
                                onClick={()=>handleEmployeeClick(user.id)}>
                        <div className="employee-profile">
                            <img src={user.image} alt="avatar" />
                            <span className="employee-name">{user.firstName} {user.lastName}</span>

                        </div>
                        <div className="employee-info">
                            <span className="employee-role">Role: {user.role}</span>
                            <span className="employee-email">Email: {user.email}</span>
                            <span className="employee-age">Age:{user.age}</span>
                        </div>
                    </div>
                    
                })}

                    
            </div>
        </div>
    )

}
export default EmployeesPage;