import { createSlice } from "@reduxjs/toolkit";
import { initialTables } from "../data/tableData";

const tablesSlice = createSlice({
    name: 'tables',
    initialState: {
        list: initialTables,
    },
    reducers: {
        updateTableStatus: (state, action) => {
            const { id, status, reserveName, reserveTime } = action.payload;
            const table = state.list.find(t => t.id === id);

            if (table) {
                table.status = status;
                table.reserveName = reserveName || null;
                table.reserveTime = reserveTime || null;

                if (status === 'free') {
                    table.order = {
                        preparing: [],
                        served: []
                    };
                };
                table.waiterId = null;
                table.waiterName = null;
            }
        },
        setTableWaiter: (state, action) => {
            const { id, waiterId, waiterName } = action.payload;
            const table = state.list.find(t => t.id === id);

            if (table) {
                table.waiterId = waiterId;
                table.waiterName = waiterName;
            }
        },
        addDishOrder: (state, action) => {
            const { tableId, dish } = action.payload;
            const table = state.list.find(t => t.id === tableId);

            if (table) {
                if (table.status === 'free' || table.status === "reserved") table.status = 'occupied';

                const existingDish = table.order.preparing.find(d => d.id === dish.id);
                if (existingDish) {
                    existingDish.quantity += 1;

                } else {
                    table.order.preparing.push({ ...dish, quantity: 1 })
                }
            }
        },
        serveDishOrder: (state, action) => {
            const { tableId, dishId } = action.payload;
            const table = state.list.find(t => t.id === tableId);

            if (table) {
                // find a original dish
                const originalDish = table.order.preparing.find(d => d.id === dishId);

                if (originalDish) {
                    // create a new object copy
                    const dishCopy = { ...originalDish };

                    // delete from cooking list
                    table.order.preparing = table.order.preparing.filter(d => d.id !== dishId);

                    // check maybe dish has in a served
                    const existingServed = table.order.served.find(d => d.id === dishId);

                    if (existingServed) {
                        existingServed.quantity += dishCopy.quantity;
                    } else {
                        table.order.served.push(dishCopy);
                    }
                }
            }
        },
        removeDishFromOrder: (state, action) => {
            const { tableId, dishId, type } = action.payload;
            const table = state.list.find(t => t.id === tableId);

            if (table) {
                table.order[type] = table.order[type].filter(d => d.id !== dishId);
            }
        }


    }
});

export const { updateTableStatus, setTableWaiter, addDishOrder, serveDishOrder, removeDishFromOrder } = tablesSlice.actions;
export default tablesSlice.reducer;