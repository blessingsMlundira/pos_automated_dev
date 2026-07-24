import {
    Box,
    Grid,
    Paper,
    Typography
} from "@mui/material";



import SummaryCards from "./SummaryCards";
import ProductSearch from "./ProductSearch";
import ProductList from "./ProductList";
import PopularProducts from "./PopularProducts";
import ShoppingCart from "./ShoppingCart";
import PaymentSection from "./PayementSection";
import FooterShortcuts from "./FooterShortcuts";
import PosSummary from "./PosSummary";

export default function POSPage() {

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

                <SummaryCards />

                <Grid container spacing={3} >

                    <Grid item xs={12} sx={{width: "40%"}}>

                        <ProductSearch  />

                        <Box mt={3}  >
                            <ProductList />
                        </Box>  

                    </Grid>
                    

                    <Grid item xs={12} sx={{width: "55%"}}>

                        <ShoppingCart />

                        <Grid item xs={12} md={6}>
                                <PosSummary />
                            </Grid>

                        

                    </Grid>
                    

                    <Grid container spacing={2} sx={{ width: "100%" }}>
                            {/* Left Column */}
                            <Grid item xs={12} md={6}>
                                <PopularProducts />
                            </Grid>

                            {/* Right Column */}
                            <Box mt={3}>
                            <PaymentSection />
                        </Box>
                    </Grid>
                    
                </Grid>

                <Box mt={3}>
                    <FooterShortcuts />
                </Box>

            </Box>

        </Box>
    );
}