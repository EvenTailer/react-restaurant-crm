import {React,useState} from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useGetEmployeesQuery } from "../../store/api/apiSlice";
import { updateTableStatus, setTableWaiter } from "../../store/tablesSlice.js";
import './tableDetail.scss';
import TableStatusBlock from "./TableStatusBlock.jsx";
import TableWaiterBlock from "./TableWaiterBlock.jsx";


const TableDetailPage = () => {

    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    // take a table data 
    const table = useSelector((state) =>
        state.tables.list.find((t) => t.id === Number(id)));

    // local state for reserved form
    const [reserveName,setReserveName] = useState(table?.reserveName || "");
    const [reserveTime,setReserveTime] = useState(table?.reserveTime || "");
    
    // preparing a list of employees(weiter)
    const { data: employeesData, isLoading: employeesLoading } = useGetEmployeesQuery();
    if (!table) return <div>Table not found</div>;

    
    return (
        <div className="table-detail-page">
            <div className="detail-header">
                <button onClick={() => navigate('/')} className="btn-back">Back to layout of the hall </button>
                <h1>Managing table №{table.id}</h1>
            </div>
            <div className="detail-grid">
                <div className="setting-card">
                    
                    <TableStatusBlock
                    table={table}
                    />
                    
                    <TableWaiterBlock
                    table={table}
                    />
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
                        <span>0 $</span>
                    </div>
                </div>
            </div>
        </div>
    )

}
export default TableDetailPage