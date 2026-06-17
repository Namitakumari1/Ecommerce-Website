import Cart from '../models/cartModel.js';

// Add item to cart
export const addToCart = async (req, res) => {
    try {
        const { userId, productId } = req.body;

        let cart = await Cart.findOne({ userId });

        // If cart does not exist
        if (!cart) {
            cart = new Cart({
                userId,
                items: [{ productId, quantity: 1 }]
            });
        } else {

            // Find existing product in cart
            let item = cart.items.find(
                i => i.productId.toString() === productId
            );

            if (item) {
                item.quantity += 1;
            } else {
                cart.items.push({
                    productId,
                    quantity: 1
                });
            }
        }

        await cart.save();

        res.json({
            message: "Item added to cart",
            cart
        });

    } catch (err) {
        res.status(500).json({
            message: "Server Error",
            err
        });
    }
};

//remove item from cart
export const removeItem = async(req,res) => {
    try{
        const { userId, productId } = req.body;

        const cart = await Cart.findOne( { userId} );
        if(!cart){
            return res.status(404).json({ message:'Cart not found' });
        }

        cart.items = cart.items.filter(
            i => i.productId.toString() !== productId
        )
        await cart.save();
        res.json({ message:'Item removed from the cart' }),
        cart
    }
    catch(error){
        res.status(500).json({message:"Server Error", error});
    }
}


//Update item qauntity in cart
export const updateItem = async(req,res) => {
    try{
        const { userId, productId, quantity } = req.body;

        const cart = await Cart.findOne( {userId} );
        if(!cart){
            return res.status(404).json({ message:'Cart is not found' });
        }

        const item = cart.items.find(
            i => i.productId.toString() === productId
        )
        if(item){
            item.quantity = quantity;
        }
        await cart.save();
        res.json({ message: 'Item removed from the cart',cart });
    }
    catch(error){
        res.status(500).json({ message:'Server Error', error });
    }
}

// Get cart by userID
export const getCart = async (req,res) => {
    try{
        const { userId } = req.params;

        const cart = await Cart.findOne({ userId }).populate('items.productId');
        res.json(cart);

    }
    catch(err) {
        res.status(500).json({ message:'Server Error', err });
    }
}


