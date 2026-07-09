import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateTableStatus } from "../../store/tablesSlice";
import { initialTables } from "../../data/tableData";

const TableStatusBlock = ({ table }) => {

    const dispatch = useDispatch();
    const tables = useSelector((state) => state.tables.list)
    const [reserveName, setReserveName] = useState(table?.reserveName || '');
    const [reserveTime, setReserveTime] = useState(table?.reserveTime || '');
    // variale flag for edit reservation
    const [isEding, setIsEditing] = useState(!table?.reserveName);

    useEffect(() => {
        setReserveName(table?.reserveName || '');
        setReserveTime(table?.reserveTime || '');
    }, [table?.reserveName, table?.reserveTime]);

    // change a table status
    const handleStatusChange = (newStatus) => {
        dispatch(updateTableStatus({
            id: table.id,
            status: newStatus,
            reserveName: newStatus === 'reserved' ? table?.reserveName : null,
            reserveTime: newStatus === 'reserved' ? table?.reserveTime : null

        }));
    }

    // save name and time reservation and change flag edit
    const handleSaveReservation = (e) => {

        e.preventDefault();
        if (!reserveName.trim() || !reserveTime.trim()) {
            alert('Please fill in both name and time');
            return;
        }

        dispatch(updateTableStatus({
            id: table.id,
            status: 'reserved',
            reserveName: reserveName,
            reserveTime: reserveTime,
        }))

        setIsEditing(false)

    };

    return (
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
            {table.status === 'reserved' && (
                <div className="reservation-container">
                    {isEding ? (
                        <form onSubmit={handleSaveReservation}
                        className="reservation-form">
                        <h4>Reservation details</h4>
                        <div className="form-group">
                            <label>Guest Name:</label>
                            <input type="text"
                                value={reserveName}
                                onChange={(e) => setReserveName(e.target.value)}
                                placeholder="e.g. John Doe"
                            />
                        </div>
                        <div className="form-group">
                            <label>Time:</label>
                            <input type="time"
                                value={reserveTime}
                                onChange={(e) => setReserveTime(e.target.value)}
                            />
                        </div>
                        <button className="btn-save-reserve"
                            type="submit"
                        >Save Reservation</button>
                    </form>
                    ) : (
                        <div className="reservation-info-display">
                            <div>
                                <p>👤 Name: {table.reserveName}</p>
                                <p>⏰ Time: {table.reserveTime}</p>
                            </div>
                            <button type="button" onClick={() => setIsEditing(true)}>
                                ✏️ Edit
                            </button>
                        </div>

                    )}
                </div>
            )}
        </section>

    )

}
export default TableStatusBlock;