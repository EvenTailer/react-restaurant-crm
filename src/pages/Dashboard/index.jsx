import React,{useState} from "react";
import { initialTables } from "../../data/tableData.js";
import './dashboard.scss';

const DashboardPage = ()=> {
    const [tables,setTabels] = useState(initialTables);

    const handleTableCheck = (tableId)=>{
        console.log(`Clicked on table ${tableId}`);
        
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
                    onClick={()=>handleTableCheck(table.id)}
                    >
                        <div className="table-number"> Table №{table.number}</div>
                        <div className="table-capacity">👤 Places : {table.capacity} </div>
                        {table.status === 'reserved' && table.reserveTime && (
                            <div className="teble time"> ⏰ {table.reserveTime},{table.reserveName}</div>
                        )}
                    </div> 
                })}
            </div>
        </div>
    )
};
export default DashboardPage