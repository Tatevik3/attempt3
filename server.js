import express from 'express';
import dotenv from 'dotenv';
import stripe from 'stripe';
// load variables 
dotenv.config();

// start server
const app = express();

app.use(express.static('public'));
app.use(express.json());

//home route 
app.get('/', (req, res) => {
    res.sendFile('index.html', { root: 'public' });
});

// Stripe 
let stripeGateway = stripe(process.env.stripe_api);

app.post('/stripe-checkout', async (req, res) => {
const lineItems = req.body.items.map((item) =>{
    const unitAmount = parseInt(item.price.replace(/[^0-9.-]+/g, '')*100);
    console.log("item-price: ", item.price);
    console.log("unitAmount:", unitAmount);
    return{
        price_data:{
            currency: "usd",
            product_data:{
                name: item.title,
                images: [item.prodcutImg]
            },
            unit_amount: unitAmount,
        },
        quantity: item.quantity,
    };
    });
    console.log("lineItems:", lineItems);

    // create checkout session
    const session = await stripeGateway.checkout.sessions.create({
        payment_method_types: ['card'],
        mode: 'payment',
        success_url: `${DOMAIN}/success.html`,
        cancel_url: `${DOMAIN}/cancel.html`,
        line_items: lineItems,
        //asking address in stripe checkout page
        billing_address_collection: 'required'
    });
    res.json(session.url);
});

app.listen(3000, () => {
    console.log('listening on port 3000');
});