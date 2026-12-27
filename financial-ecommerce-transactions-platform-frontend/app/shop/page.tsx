import { Container, Typography } from "@mui/material";
import { ProductTypeSelect } from "@/components/shop/ProductTypeSelect";
import { LoadFailure } from "@/components/ui/LoadFailure";
import { loadShopPageData } from "./loadShopPageData";

export default async function ShopPage() {
  const shopPageData = await loadShopPageData();

  if (!shopPageData.ok) {
    return <LoadFailure failure={shopPageData} title="We couldn’t load the shop" />;
  }

  const { productTypes } = shopPageData.data;

  return (
    <Container component="main" maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" sx={{ fontWeight: 600 }}>
        Shop
      </Typography>

      <ProductTypeSelect productTypes={productTypes} />
    </Container>
  );
}
