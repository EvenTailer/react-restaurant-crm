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
            }
        },
        setTableWaiter: (state, action) => {
            const { id, waiterId, waiterName } = action.payload;
            const table = state.list.find(t => t.id === id);

            if (table) {
                table.waiterId = waiterId;
                table.waiterName = waiterName;
            }
        }

    }
});

export const {updateTableStatus,setTableWaiter} = tablesSlice.actions;
export default tablesSlice.reducer;