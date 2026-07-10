import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { serveDishOrder, removeDishFromOrder,updateTableStatus} from "../../store/tablesSlice";

const TableOrderBlock = ({ table }) => {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const preparingItems = table?.order?.preparing || [];
    const servedItems = table?.order?.served || [];

    // move dish is served  
    const handleServe = (dishId) => {
        dispatch(serveDishOrder({ tableId: table.id, dishId }));
    }

    // delete dish from list
    const handleCancel = (dishId, type) => {
        dispatch(removeDishFromOrder({ tableId: table.id, dishId, type }));
    }
    // Total order sum
    const calculateTotal = () => {
        const preTotal = preparingItems.reduce((sum, d) => sum + (d.price * d.quantity), 0);
        const srvTotal = servedItems.reduce((sum, d) => sum + (d.price * d.quantity), 0);

        return preTotal + srvTotal;
    }

    return (
        <div className="order-card">
            <h3>Current order</h3>
            {preparingItems.length === 0 && servedItems.length === 0 ? (
                <div className="order-placeholder">
                    <p>The order is empty yet</p>
                    <button className="btn-add-dishes" onClick={() => navigate('/menu', { state: { fromTableId: table.id } })}>
                        + Add dishes
                    </button>
                </div>
            ) : (<div className="order-split-container">

                <div className="order-sub-list preparing">
                    <h4>In Progress ({preparingItems.length})</h4>
                    {preparingItems.length === 0 ? <p>Kitchen is resting...</p> : (

                        <ul>
                            {preparingItems.map(dish => (
                                <li key={dish.id}>
                                    <span>{dish.name} <strong> qyantity :{dish.quantity}</strong></span>
                                    <div>
                                        <img src={dish.image} alt="" />
                                        <span>{dish.price * dish.quantity} $</span>
                                        <button onClick={() => handleServe(dish.id)}>✔️ Serve</button>
                                        <button onClick={() => handleCancel(dish.id, 'preparing')}>❌</button>
                                    </div>
                                </li>
                            ))
                            }
                        </ul>
                    )}
                </div>

                <div className="order-sub-list served">
                    <h4>🍽️ Served Items ({servedItems.length})</h4>
                    {servedItems.length === 0 ? <p>Nothing served yet.</p> : (
                        <ul>
                            {servedItems.map(dish => {
                                console.log(dish.name);
                                

                               return <li key={dish.id}>
                                    <span><span>✓</span>{dish.name} <strong>x{dish.quantity}</strong></span>
                                    <div>
                                        <img src={dish.image} alt="" />
                                        <   span>{dish.price * dish.quantity} $</span>
                                        <button onClick={() => handleCancel(dish.id, 'served')}>Remove</button>
                                    </div>
                                </li>
                            })}
                        </ul>
                    )}
                </div>

                <button className="btn-add-dishes" onClick={() => navigate('/menu', { state: { fromTableId: table.id } })} >
                    + Add more dishes
                </button>
            </div>)}

            {(preparingItems.length > 0 || servedItems.length > 0) && (
            <div className="order-billing-zone">
                <div className="total-check">
                    <span>Total Bill:</span>
                    <span>{calculateTotal()} $</span>
                </div>
                
                <button 
                    className="btn-close-order"
                    onClick={() => {
                        if (window.confirm("Вы уверены, что хотите закрыть счёт и освободить стол?")) {
                            
                            dispatch(updateTableStatus({
                                id: table.id,
                                status: 'free',
                                reserveName: null,
                                reserveTime: null
                            }));
                        }
                    }}
                >
                    💵 Close Order & Free Table
                </button>
            </div>
        )}

        </div>
    )
}
export default TableOrderBlock;