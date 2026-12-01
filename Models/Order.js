import { model } from "mongoose";

const Order = model("Order", {
    products: [ 
        {
            name: String,
            quantity: Number,
            price: Number,
        },
    ],   
    totalAmount: Number,
    status: String,
    orderNumber: {
    type: Number,
    },
});

export default Order;