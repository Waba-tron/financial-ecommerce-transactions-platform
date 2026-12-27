"use client";

import { useState, useTransition } from "react";
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
} from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import {
  createProduct,
  deleteProduct,
  updateProduct,
  type Product,
  type ProductValuesInput,
} from "@/actions/products";
import type { ProductType } from "@/components/shop/ProductTypeSelect";

export function AdminProducts({
  initialProducts,
  productTypes,
}: {
  initialProducts: Product[];
  productTypes: ProductType[];
}) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, startSaving] = useTransition();

  const defaultTypeId = productTypes[0]?.id ?? 0;

  const { control, handleSubmit, reset } = useForm<ProductValuesInput>({
    defaultValues: {
      name: "",
      description: "",
      price: 0,
      productTypeId: defaultTypeId,
    },
  });

  const openCreate = () => {
    setError(null);
    setEditingId(null);
    reset({
      name: "",
      description: "",
      price: 0,
      productTypeId: defaultTypeId,
    });
    setIsFormOpen(true);
  };

  const openEdit = (product: Product) => {
    setError(null);
    setEditingId(product.id);
    reset({
      name: product.name,
      description: product.description,
      price: product.price,
      productTypeId: product.productTypeId,
    });
    setIsFormOpen(true);
  };

  const closeForm = () => setIsFormOpen(false);

  const onSubmit = (productInputValues: ProductValuesInput) => {
    setError(null);

    startSaving(async () => {
      const response =
        editingId == null
          ? await createProduct(productInputValues)
          : await updateProduct(editingId, productInputValues);

      if (!response.ok) {
        setError(response.error);
        return;
      }

      const savedProduct = response.data;

      if (editingId == null) {
        setProducts((products) => [...products, savedProduct]);
      } else {
        setProducts((products) => products.map((product) => product.id === savedProduct.id ? savedProduct : product));
      }

      setIsFormOpen(false);
    });
  };

  const handleDelete = async (id: number) => {
    setDeletingId(id);
    setError(null);

    const response = await deleteProduct(id);

    if (!response.ok) {
      setError(response.error);
    } else {
      setProducts((products) => products.filter((p) => p.id !== id));
    }

    setDeletingId(null);
  };

  return (
    <Stack spacing={2}>
      {error && <Alert severity="error">{error}</Alert>}

      <Stack direction="row" sx={{ justifyContent: "flex-end" }}>
        <Button variant="contained" onClick={openCreate}>
          Add product
        </Button>
      </Stack>

      <Paper variant="outlined">
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Type</TableCell>
              <TableCell align="right">Price</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id}>
                <TableCell>{product.name}</TableCell>
                <TableCell>{product.productTypeName}</TableCell>
                <TableCell align="right">${product.price.toFixed(2)}</TableCell>
                <TableCell align="right">
                  <Stack
                    direction="row"
                    spacing={1}
                    sx={{ justifyContent: "flex-end" }}
                  >
                    <Button size="small" onClick={() => openEdit(product)}>
                      Edit
                    </Button>
                    <Button
                      size="small"
                      color="error"
                      loading={deletingId === product.id}
                      onClick={() => handleDelete(product.id)}
                    >
                      Delete
                    </Button>
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

      <Dialog open={isFormOpen} onClose={closeForm} fullWidth maxWidth="sm">
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <DialogTitle>
            {editingId == null ? "Add product" : "Edit product"}
          </DialogTitle>
          <DialogContent>
            <Stack spacing={2} sx={{ mt: 1 }}>
              {error && <Alert severity="error">{error}</Alert>}
              <Controller
                name="name"
                control={control}
                rules={{ required: "Name is required" }}
                render={({ field, fieldState }) => (
                  <TextField
                    {...field}
                    label="Name"
                    fullWidth
                    error={!!fieldState.error}
                    helperText={fieldState.error?.message}
                  />
                )}
              />
              <Controller
                name="description"
                control={control}
                render={({ field, fieldState }) => (
                  <TextField
                    {...field}
                    label="Description"
                    fullWidth
                    multiline
                    minRows={2}
                    error={!!fieldState.error}
                    helperText={fieldState.error?.message}
                  />
                )}
              />
              <Controller
                name="price"
                control={control}
                rules={{
                  validate: (value) =>
                    (!Number.isNaN(value) && value >= 0) ||
                    "Enter a price of 0 or more",
                }}
                render={({ field, fieldState }) => (
                  <TextField
                    {...field}
                    value={Number.isNaN(field.value) ? "" : field.value}
                    onChange={(e) =>
                      field.onChange(
                        e.target.value === "" ? NaN : Number(e.target.value),
                      )
                    }
                    label="Price"
                    type="number"
                    fullWidth
                    error={!!fieldState.error}
                    helperText={fieldState.error?.message}
                  />
                )}
              />
              <Controller
                name="productTypeId"
                control={control}
                rules={{ required: "Product type is required" }}
                render={({ field, fieldState }) => (
                  <TextField
                    {...field}
                    onChange={(e) => field.onChange(Number(e.target.value))}
                    label="Product type"
                    select
                    fullWidth
                    error={!!fieldState.error}
                    helperText={fieldState.error?.message}
                  >
                    {productTypes.map((type) => (
                      <MenuItem key={type.id} value={type.id}>
                        {type.name}
                      </MenuItem>
                    ))}
                  </TextField>
                )}
              />
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={closeForm}>Cancel</Button>
            <Button type="submit" variant="contained" loading={isSaving}>
              Save
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Stack>
  );
}
