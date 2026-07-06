import React,{useState} from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import './dashboard.scss';

const DashboardPage = ()=> {
    const tables = useSelector((state) =>state.tables.list);
    const navigate = useNavigate()

    const handleTableClick = (tableId)=>{
        console.log(`click on table ${tableId}`);
        
        navigate(`/table/${tableId}`)
    }
    return (
        <div className="dashboard-page">
            <div className="dashboard-header">
                <h1>The layout of the hall</h1>
                <div className="status-legend">
                    <span className="legend-item free">Free</span>
                    <span className="legend-item reserved">Reserved</span>
                    <span className="legend-item occupied">Occupied</span>
                </div>

            </div>

            <div className="tables-grid">
                {tables.map((table)=>{
                    
                    
                    return <div key={table.id}
                    className={`crm-table ${table.status}`}
                    onClick={()=>handleTableClick(table.id)}
                    >
                        <div className="table-number"> Table №{table.number}</div>
                        <div className="table-capacity">👤 Places : {table.capacity} </div>
                        {table.status === 'reserved' && table.reserveTime && (
                            <div className="table-time"> ⏰ {table.reserveTime},{table.reserveName}</div>
                        )}
                        {table.waiterName && <div className="table-waiter">🏃‍♂️{table.waiterName}</div>}
                    </div> 
                })}
            </div>
        </div>
    )
};
export default DashboardPage