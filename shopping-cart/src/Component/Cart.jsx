import { useCart } from "../context/CartContext";

export const Cart = () => {

    const { cart, removeFromCart, updateQty } = useCart();

    const totalCartPrice = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <div>
            <div className="container">
                <h2 className="mb-3">Your Cart</h2>

                {cart.length === 0 ? (
                    <p className="alert alert-info">
                        Your cart is empty.
                    </p>
                ) : (
                    <>
                        <table className="table table-bordered align-middle">
                            <thead className="table-light">
                                <tr>
                                    <th>Product</th>
                                    <th>Price</th>
                                    <th>Qty</th>
                                    <th>Subtotal</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {cart.map((item) => (
                                    <tr key={item.id}>
                                        <td>{item.name}</td>

                                        <td>${item.price}</td>

                                        <td style={{ width: "120px" }}>
                                            <input
                                                type="number"
                                                min="1"
                                                className="form-control text-center"
                                                value={item.quantity}
                                                onChange={(e) =>
                                                    updateQty(
                                                        item.id,
                                                        parseInt(e.target.value) || 1
                                                    )
                                                }
                                            />
                                        </td>

                                        <td>
                                            $
                                            {(
                                                item.price * item.quantity
                                            ).toFixed(2)}
                                        </td>

                                        <td>
                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() =>
                                                    removeFromCart(item.id)
                                                }
                                            >
                                                Remove
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        <div className="text-end fw-bold fs-5">
                            Total: ${totalCartPrice.toFixed(2)}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};