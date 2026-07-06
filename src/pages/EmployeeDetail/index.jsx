import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useGetEmployeeByIdQuery, useGetEmployeesQuery } from "../../store/api/apiSlice";
import './employeeDetail.scss';

const EmployeeDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { data: employee, isLoading, isError } = useGetEmployeeByIdQuery(id);

    if (isLoading) {
        return <div className="loading">Loading employee details...</div>
    }

    if (isError || !employee) {
        return (
            <div className="error-container">
                <h2>Employee not found</h2>
                <button onClick={() => navigate('/employees')}>Back to list</button>
            </div>
        )
    }
    return (
        <div className="employee-detail">
            <button
                onClick={() => navigate('/employees')}
                className="back-btn"
            >
                Back to employees
            </button>
            <div className="detail-card">
                <div className="detail-header">
                    <img src={employee.image} alt="avatar" />
                    <div>
                        <h1>{employee.firstName} {employee.lastName}</h1>
                        <p className="role-badge">{employee.role || "No role"}</p>
                    </div>
                </div>
                <div className="detail-info">
                    <div className="info-grid">
                        <div className="info-item">
                            <label>Email</label>
                            <p>{employee.email}</p>
                        </div>
                        <div className="info-item">
                            <label>Phone</label>
                            <p>{employee.phone}</p>
                        </div>
                        <div className="info-item">
                            <label>Age</label>
                            <p>{employee.age}</p>
                        </div>
                        <div className="info-item">
                            <label>Gender</label>
                            <p>{employee.gender}</p>
                        </div>
                        <div className="info-item">
                            <label>Birth Date</label>
                            <p>{employee.birthDate}</p>
                        </div>
                        <div className="info-item">
                            <label>Username</label>
                            <p>@{employee.username}</p>
                        </div>
                    </div>
                </div>
                <div className="detail-section">
                    <h3>Address</h3>
                    <p>{employee.address?.address}</p>
                    <p>{employee.address?.city}</p>
                </div>
                <div className="detail-section">
                    <h3>University</h3>
                    <p>{employee.university}</p>
                </div>
            </div>


        </div>
    )
}
export default EmployeeDetailPage;