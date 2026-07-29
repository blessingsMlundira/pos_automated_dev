import {
    Box,
    Grid,
    Paper,
    Typography
} from "@mui/material";
import { useState, useEffect } from "react";



import SummaryCards from "./SummaryCards";
import ProductSearch from "./ProductSearch";
import ProductList from "./ProductList";
import PopularProducts from "./PopularProducts";
import ShoppingCart from "./ShoppingCart";
import PaymentSection from "./PayementSection";
import FooterShortcuts from "./FooterShortcuts";
import PosSummary from "./PosSummary";

export default function POSPage() {

    const [selectedCustomer, setSelectedCustomer] = useState("walk-in");
    const [discountValue, setDiscountValue] = useState("");
    const [discountType, setDiscountType] = useState("%");
    const [searchTerm, setSearchTerm] = useState("");
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [sales,setSales] = useState([]);
    const [cart, setCart] = useState([]);
    const [paymentMethod, setPaymentMethod] = useState("Cash");

    // Helper safely format currency values
  const formatCurrency = (val) => `K${(Number(val) || 0).toFixed(2)}`;



    let discountAmount = 0;
     const subtotal = cart.reduce(
        (sum, item) => sum + item.total,
        0
    );

    if(discountType === "%"){
        discountAmount =
        subtotal * (Number(discountValue)/100);
    }
    else{
        discountAmount =
        Number(discountValue);
    }



   


    const discountedSubtotal = Math.max(
        subtotal - discountAmount,
        0
    );


    const vat =
        discountedSubtotal * 0.16;


    const total =
        discountedSubtotal + vat;


    



    const [customers, setCustomers] = useState([
        {
            id: 1,
            name: "John Banda",
        },
        {
            id: 2,
            name: "Mary Phiri",
        },
    ]);

    
const printReceipt = (sale) => {
    if (!sale) return;

    // 1. Safely handle popup window
    const receiptWindow = window.open("", "_blank", "width=400,height=600");

    if (!receiptWindow) {
      alert("Please allow popups for this app to enable printing.");
      return;
    }

    const itemsHtml = (sale.items || [])
      .map(
        (item) => `
        <tr>
            <td>${item.name || "Item"}</td>
            <td style="text-align:center">${item.qty || 0}</td>
            <td style="text-align:right">${formatCurrency(item.price)}</td>
            <td style="text-align:right">${formatCurrency(item.total)}</td>
        </tr>
      `
      )
      .join("");

    // Calculate subtotal & VAT fallback if server didn't explicitly pass them
    const subtotal = sale.subtotal ?? (sale.total ? sale.total / 1.16 : 0);
    const vat = sale.vat ?? (sale.total ? sale.total - subtotal : 0);

    receiptWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Receipt ${sale.invoice || ""}</title>
        <style>
          body { font-family: Arial, sans-serif; padding:20px; }
          .receipt { max-width:320px; margin:auto; }
          h2 { text-align:center; margin-bottom:5px; }
          .meta { text-align:center; font-size:12px; margin-bottom:15px; }
          table { width:100%; border-collapse:collapse; font-size:12px; }
          th, td { padding:6px 0; border-bottom:1px dashed #ccc; }
          th { text-align:left; }
          .total { font-weight:bold; font-size:14px; text-align:right; margin-top:10px; }
          .footer { text-align:center; font-size:11px; margin-top:15px; }
          .logo { display:block; margin:0 auto 10px auto; width:70px; height:70px; border-radius:50%; object-fit:cover; }
          
          @media print {
            body { padding: 0; }
          }
        </style>
      </head>
      <body>
        <div class="receipt">
            <img src="/logo.jpeg" class="logo" alt="Logo" />
            <h2>POS RECEIPT</h2>

            <div class="meta">
                Invoice: ${sale.invoice || "N/A"}<br/>
                Date: ${new Date().toLocaleString()}<br/>
                Customer:  "Walk-in"
            </div>

            <table>
                <thead>
                  <tr>
                      <th>Item</th>
                      <th style="text-align:center">Qty</th>
                      <th style="text-align:right">Price</th>
                      <th style="text-align:right">Total</th>
                  </tr>
                </thead>
                <tbody>
                    ${itemsHtml}
                </tbody>
            </table>

            <div style="display:flex; justify-content:space-between; margin-top:15px; font-size:13px;">
                <span>Subtotal:</span>
                <span>${formatCurrency(subtotal)}</span>
            </div>

            <div style="display:flex; justify-content:space-between; margin-top:5px; font-size:13px;">
                <span>VAT (16%):</span>
                <span>${formatCurrency(vat)}</span>
            </div>

            <div class="total">
                Grand Total: ${formatCurrency(sale.total)}
            </div>

            <div style="font-size:12px; margin-top:10px; text-align:center;">
                Payment: ${sale.payment_method || sale.paymentMethod || "Cash"}<br/>
                Received: ${formatCurrency(sale.amount_received ?? sale.amountReceived)}<br/>
                Change: ${formatCurrency(sale.change)}
            </div>

            <div class="footer">
                Thank you for your purchase!
            </div>
        </div>
        <script>
          // Wait for images to load before printing
          window.onload = function() {
            window.focus();
            window.print();
            // Close window automatically after printing dialog is closed/canceled
            window.onafterprint = function() {
              window.close();
            };
          };
        </script>
      </body>
      </html>
    `);

    receiptWindow.document.close();
  };

    



    const filteredProducts = products.filter((product) => {

        const search = searchTerm.toLowerCase();

        if (!search) return true;

        return (
            product.name?.toLowerCase().includes(search) ||
            product.category?.toLowerCase().includes(search) ||
            product.sku?.toLowerCase().includes(search) ||
            product.barcode?.toLowerCase().includes(search)
        );

    });

     async function fetchProducts() {

            try {

            setLoading(true);

            const response = await fetch(
                "http://localhost:5000/api/products"
            );

            const data = await response.json();

            setProducts(data);

            } catch(error) {

            console.error(
                "Failed to load products:",
                error
            );

            } finally {

            setLoading(false);

            }

        }


    useEffect(() => {


        fetchProducts();

    }, []);



   


   function handleAddToCart(product, quantity = 1) {

    setCart((currentCart) => {

        const existingProduct = currentCart.find(
            item => item.product_id === product.id
        );


        if(existingProduct){

            return currentCart.map(item => {

                if(item.product_id === product.id){

                    const newQty = item.qty + quantity;

                    return {
                        ...item,
                        qty: newQty,
                        total: newQty * item.price
                    };

                }

                return item;

            });

        }


        return [
            ...currentCart,
            {
                product_id: product.id,
                name: product.name,
                price: Number(product.price),
                stock: product.stock,
                qty: quantity,
                total: Number(product.price) * quantity
            }
        ];

    });

}

function increaseQuantity(productId){

    setCart(currentCart =>
        currentCart.map(item => {

            if(item.product_id === productId){

                const newQty = item.qty + 1;


                if(newQty > item.stock){
                    return item;
                }


                return {
                    ...item,
                    qty:newQty,
                    total:newQty * item.price
                };

            }

            return item;

        })
    );

}

function decreaseQuantity(productId){

    setCart(currentCart =>
        currentCart.map(item => {

            if(item.product_id === productId){

                const newQty = item.qty - 1;

                return {
                    ...item,
                    qty:newQty,
                    total:newQty * item.price
                };

            }

            return item;

        })
        .filter(item => item.qty > 0)
    );

}

function removeItem(productId){

    setCart(currentCart =>
        currentCart.filter(
            item => item.product_id !== productId
        )
    );

}

function clearCart(){

    setCart([]);

}

function focusSearch(){

    const searchInput =
        document.querySelector(
            "input[placeholder='Search by name, SKU, category or barcode']"
        );

    searchInput?.focus();

}

function cancelSale(){

    if(cart.length > 0){

        const confirmCancel =
            window.confirm(
                "Cancel current sale?"
            );


        if(confirmCancel){

            clearCart();

        }

    }

}


function activateDiscount(){

    const discountInput =
        document.querySelector(
            "input"
        );

    discountInput?.focus();

}

function holdSale(){

     alert(
        "Sale placed on hold"
    );

}

function openScanner(){

    console.log(
        "Opening barcode scanner"
    );

}


const summary = {

    totalSales: cart.reduce(
        (sum, item) => sum + item.total,
        0
    ),


    transactions: cart.length > 0 ? 1 : 0,


    itemsSold: cart.reduce(
        (sum, item) => sum + item.qty,
        0
    ),


    averageSale:
        cart.length > 0
            ? cart.reduce(
                (sum, item) => sum + item.total,
                0
              ) / cart.length
            : 0

};


    return (
        <Box
            sx={{
                display: "flex",
                minHeight: "100vh",
                background: "linear-gradient(180deg, #eef4ff 0%, #fdf7ff 100%)",
            }}
        >

            {/* <Sidebar /> */}

            <Box sx={{ flex: 1, px: { xs: 2, md: 3 }, py: { xs: 2, md: 3 } }}>

                {/* <Header /> */}

                <SummaryCards
                    summary={summary}
                />

                <Grid container spacing={3} >

                    <Grid item xs={12} sx={{width: "40%"}}>

                        <ProductSearch
                            searchTerm={searchTerm}
                            onSearchChange={setSearchTerm}
                        />

                        <Box mt={3}  >
                            <ProductList
                                products={filteredProducts}
                                loading={loading}
                                onAddToCart={handleAddToCart}
                                />
                        </Box>  

                    </Grid>
                    

                    <Grid item xs={12} sx={{width: "55%"}}>

                        <ShoppingCart

                            cart={cart}

                            onIncreaseQuantity={increaseQuantity}

                            onDecreaseQuantity={decreaseQuantity}

                            onRemoveItem={removeItem}

                            onClearCart={clearCart}

                        />

                        <Grid item xs={12} md={6}>
                                <PosSummary
                                    customers={customers}
                                    selectedCustomer={selectedCustomer}
                                    onCustomerChange={setSelectedCustomer}

                                    discountValue={discountValue}
                                    onDiscountValueChange={setDiscountValue}

                                    discountType={discountType}
                                    onDiscountTypeChange={setDiscountType}

                                    subtotal={subtotal}
                                    vat={vat}
                                    total={total}
                                />
                            </Grid>

                        

                    </Grid>
                    

                    <Grid container spacing={2} sx={{ width: "100%" }}>
                            {/* Left Column */}
                            <Grid item xs={12} md={6}>
                                <PopularProducts />
                            </Grid>

                            {/* Right Column */}
                            <Box mt={3}>
                            <PaymentSection
                                cart={cart}
                                total={total}
                                customer={selectedCustomer}
                                paymentMethod={paymentMethod}
                                setPaymentMethod={setPaymentMethod}
                                clearCart={clearCart}
                                setSales={setSales}
                                refreshProducts={fetchProducts}
                                printReceipt={printReceipt}
                            />
                        </Box>
                    </Grid>
                    
                </Grid>

                <Box mt={3}>
                    <FooterShortcuts

                        onSearch={focusSearch}

                        onScan={openScanner}

                        onHold={holdSale}

                        onComplete={() =>
                            document
                            .querySelector("#complete-sale-button")
                            ?.click()
                        }

                        onDiscount={activateDiscount}

                        onReceipt={() => {
                            if (cart.length === 0) return alert("Cart is empty!");
                            printReceipt({
                            invoice: "TEMP-" + Date.now().toString().slice(-4),
                            items: cart,
                            subtotal: subtotal,
                            vat: vat,
                            total: total,
                            customer: selectedCustomer,
                            payment_method: paymentMethod,
                            amount_received: total,
                            change: 0,
                            });
                        }}
                        onCancel={cancelSale}
                                        />
                </Box>

            </Box>

        </Box>
    );
}