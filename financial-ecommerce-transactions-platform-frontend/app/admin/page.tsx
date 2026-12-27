import { Container, Typography } from "@mui/material";
import { AdminProducts } from "@/components/admin/AdminProducts";
import { LoadFailure } from "@/components/ui/LoadFailure";
import { loadAdminPageData } from "./loadAdminPageData";

const PAGE_SIZE = 100;

export default async function AdminPage() {
  const adminPageData = await loadAdminPageData({ page: 1, pageSize: PAGE_SIZE });

  if (!adminPageData.ok) {
    return <LoadFailure failure={adminPageData} title="We couldn’t load the products" />;
  }

  const { products, productTypes } = adminPageData.data;

  return (
    <Container component="main" maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" sx={{ fontWeight: 600, mb: 3 }}>
        Admin · Products
      </Typography>

      <AdminProducts initialProducts={products} productTypes={productTypes} />
    </Container>
  );
}
