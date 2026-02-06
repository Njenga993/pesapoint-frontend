import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { productsApi } from '../../api/products';
import type { Product, ProductForCreate } from '../../api/types';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Table from '../../components/ui/Table';
import ProductForm from '../../components/products/ProductForm';
import styles from './products.module.css';

const ProductsPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const queryClient = useQueryClient();

  // Fetch products
  const { data: productsData, isLoading, error } = useQuery({
    queryKey: ['products'],
    queryFn: () => productsApi.getProducts().then(res => res.data),
  });

  // Mutations for CRUD operations
  const createProductMutation = useMutation({
    mutationFn: productsApi.createProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      setIsModalOpen(false);
    },
  });

  const updateProductMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<ProductForCreate> }) =>
      productsApi.updateProduct(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      setIsModalOpen(false);
      setEditingProduct(null);
    },
  });

  const deleteProductMutation = useMutation({
    mutationFn: productsApi.deleteProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });

  const handleOpenCreateModal = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (product: Product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleSubmit = (data: ProductForCreate) => {
    if (editingProduct) {
      updateProductMutation.mutate({ id: editingProduct.id, data });
    } else {
      createProductMutation.mutate(data);
    }
  };

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'sku', label: 'SKU' },
    { key: 'price', label: 'Price', render: (value: string) => `$${value}` },
    { key: 'category_name', label: 'Category' },
    {
      key: 'is_active',
      label: 'Status',
      render: (value: boolean) => (
        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${value ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {value ? 'Active' : 'Inactive'}
        </span>
      ),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_: any, item: Product) => (
        <>
          <button onClick={() => handleOpenEditModal(item)} className="text-indigo-600 hover:text-indigo-900 mr-4">Edit</button>
          <button onClick={() => deleteProductMutation.mutate(item.id)} className="text-red-600 hover:text-red-900">Delete</button>
        </>
      ),
    },
  ];

  if (error) return <div>Error loading products.</div>;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Product Management</h1>
        <Button onClick={handleOpenCreateModal}>Add New Product</Button>
      </div>

      <div className={styles.tableContainer}>
        <Table
          data={productsData?.results || []}
          columns={columns}
          isLoading={isLoading}
        />
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingProduct ? 'Edit Product' : 'Create New Product'}
      >
        <ProductForm
          onSubmit={handleSubmit}
          initialData={editingProduct}
          // --- FIX: Use isPending instead of isLoading ---
          isLoading={createProductMutation.isPending || updateProductMutation.isPending}
        />
      </Modal>
    </div>
  );
};

export default ProductsPage;