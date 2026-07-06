import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useGetEmployeesQuery } from "../../store/api/apiSlice";
import { updateTableStatus, setTableWaiter } from "../../store/tablesSlice.js";
import './tableDetail.scss';


const TableDetailPage = () => {

    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    // take a table data 
    const table = useSelector((state) =>
        state.tables.list.find((t) => t.id === Number(id)));
    
    // preparing a list of employees(weiter)
    const { data: employeesData, isLoading: employeesLoading } = useGetEmployeesQuery();
    if (!table) return <div>Table not found</div>;

    // change status function 
    const handleStatusChange = (newStatus) => {
        dispatch(updateTableStatus({
            id: table.id,
            status: newStatus,
            reserveName: newStatus === 'free' ? null : table.reserveName,
            reserveTime: newStatus === 'free' ? null : table.reserveTime
        }));
    };

    // function add weiter

    const handleWaiterChange = (e) => {
        const waiterId = Number(e.target.value);
        const waiter = employeesData.users.find((user) => user.id === waiterId);

        if (waiter) {
            dispatch(setTableWaiter({
                id: table.id,
                waiterId: waiter.id,
                waiterName: `${waiter.firstName} ${waiter.lastName}`
            }))
        }
    }
    return (
        <div className="table-detail-page">
            <div className="detail-header">
                <button onClick={() => navigate('/')} className="btn-back">Back to layout of the hall </button>
                <h1>Managing table №{table.id}</h1>
            </div>
            <div className="detail-grid">
                <div className="setting-card">
                    <section className="status-section">
                        <h3>Table status</h3>
                        <div className="status-buttons">
                            <button className={`status-btn free ${table.status === 'free' ? 'active' : ''}`}
                                onClick={() => handleStatusChange('free')}
                            >Free</button>
                            <button className={`status-btn occupied ${table.status === 'occupied' ? 'active' : ''}`}
                                onClick={() => handleStatusChange('occupied')}
                            >Occupied</button>
                            <button className={`status-btn reserved ${table.status === 'reserved' ? 'active' : ''}`}
                                onClick={() => handleStatusChange('reserved')}
                            >Reserved</button>
                        </div>
                    </section>
                    <section className="waiter-section">
                        <h3>To appoint weiter</h3>
                        {employeesLoading ? <p>Loading employees...</p> : (
                            <select value={table.waiterId || ''}
                                onChange={handleWaiterChange}
                                className="waiter-select"
                            >
                                <option value="" disabled>Choose the employees</option>
                                {employeesData?.users.map(user => (
                                    <option
                                        key={user.id}
                                        value={user.id}
                                    >
                                        {user.firstName} {user.lastName} ({user.role})
                                    </option>
                                ))}
                            </select>

                        )}
                        {table.waiterName && <p className="current-waiter">currently serving: <span>{table.waiterName}</span></p>}
                    </section>
                </div>
                {/* Info about order */}
                <div className="order-card">
                    <h3>This order</h3>
                    <div className="order-placeholder">
                        <p>Will be a dish list</p>
                        <button className="btn-add-dishes"
                            onClick={() => navigate('/menu')}
                        >go to menu</button>
                    </div>
                    <div className="total-check">
                        <span>Итого:</span>
                        <span>0 ₩</span>
                    </div>
                </div>
            </div>
        </div>
    )

}
export default TableDetailPage