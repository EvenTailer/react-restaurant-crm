import React from "react";
import { useDispatch } from "react-redux";
import { useGetEmployeesQuery } from "../../store/api/apiSlice";
import { setTableWaiter } from "../../store/tablesSlice";

const TableWaiterBlock = ({ table }) => {
    const dispatch = useDispatch();
    const { data: employeesData, isLoading: employeesLoading } = useGetEmployeesQuery();


    // add waiter on a table
    const handleWaiterChange = (e) => {
        const val = e.target.value;

        if (val === '') {
            dispatch(setTableWaiter({
                id: table.id,
                waiterId: null,
                waiterName: null
            }));
            return;
        }

        const waiterId = Number(val);
        const waiter = employeesData?.users?.find((user) => user.id === waiterId);

        if (waiter) {
            dispatch(setTableWaiter({
                id: table.id,
                waiterId: waiter.id,
                waiterName: `${waiter.firstName} ${waiter.lastName}`,
            }));
        }
    }
    return (
        <section className="waiter-section">
            <h3>To appoint weiter</h3>
            {employeesLoading ? <p>Loading employees...</p> : (
                <select value={table.waiterId || ''}
                    onChange={handleWaiterChange}
                    className="waiter-select"
                >
                    <option value="" disabled>Choose the employees</option>
                    <option value="">Not appointed (Free)</option>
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
    )
}

export default TableWaiterBlock;