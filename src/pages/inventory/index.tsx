import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { inventoryApi } from '../../api/inventory';
import type { Inventory, BulkUpdatePayload } from '../../api/types';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Table from '../../components/ui/Table';
import StockAdjustmentModal from '../../components/inventory/StockAdjustmentModal';
import BulkUpdateModal from '../../components/inventory/BulkUpdateModal';
import TransactionHistoryTable from '../../components/inventory/TransactionHistoryTable';
import styles from './inventory.module.css'; // <--- IMPORT THE STYLES

const InventoryPage: React.FC = () => {
  const [isAdjustModalOpen, setIsAdjustModalOpen] = useState(false);
  const [isBulkModalOpen, setIsBulkModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<Inventory | null>(null);
  const [isHistoryVisible, setIsHistoryVisible] = useState(false);
  const queryClient = useQueryClient();

  const { data: inventoryData, isLoading, error } = useQuery({
    queryKey: ['inventory'],
    queryFn: () => inventoryApi.getInventory().then(res => res.data),
  });

  const { data: transactionsData, isLoading: isTransactionsLoading } = useQuery({
    queryKey: ['inventory-transactions'],
    queryFn: () => inventoryApi.getTransactions().then(res => res.data),
  });

  const adjustStockMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) => inventoryApi.adjustStock(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inventory'] });
      queryClient.invalidateQueries({ queryKey: ['inventory-transactions'] });
      setIsAdjustModalOpen(false);
      setSelectedItem(null);
    },
  });

  const bulkUpdateMutation = useMutation({
    mutationFn: inventoryApi.bulkUpdateInventory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inventory'] });
      queryClient.invalidateQueries({ queryKey: ['inventory-transactions'] });
      setIsBulkModalOpen(false);
    },
  });

  const handleOpenAdjustModal = (item: Inventory) => {
    setSelectedItem(item);
    setIsAdjustModalOpen(true);
  };

  const handleAdjustStock = (data: { new_quantity: number; note: string }) => {
    if (!selectedItem) return;
    adjustStockMutation.mutate({ id: selectedItem.id, data });
  };

  const handleBulkUpdate = (data: BulkUpdatePayload[]) => {
    bulkUpdateMutation.mutate(data);
  };

  const columns = [
    { key: 'product_name', label: 'Product Name' },
    { key: 'product_sku', label: 'SKU' },
    { key: 'product_category', label: 'Category' },
    { key: 'quantity', label: 'Current Stock' },
    {
      key: 'actions',
      label: 'Actions',
      render: (_: any, item: Inventory) => (
        <Button onClick={() => handleOpenAdjustModal(item)} variant="secondary" size="sm">
          Adjust Stock
        </Button>
      ),
    },
  ];

  if (error) return <div>Error loading inventory.</div>;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Inventory Management</h1>
        <Button onClick={() => setIsBulkModalOpen(true)}>Bulk Update Stock</Button>
      </div>

      <div className={styles.tableContainer}>
        <Table
          data={inventoryData?.results || []}
          columns={columns}
          isLoading={isLoading}
        />
      </div>

      <div className={styles.collapsibleSection}>
        <button
          className={styles.collapsibleHeader}
          onClick={() => setIsHistoryVisible(!isHistoryVisible)}
        >
          <span>Transaction History</span>
          <span className={`${styles.collapsibleIcon} ${isHistoryVisible ? styles.isOpen : ''}`}>
            &#9662;
          </span>
        </button>

        {isHistoryVisible && (
          <div className="mt-4">
            <TransactionHistoryTable
              transactions={transactionsData?.results || []}
              isLoading={isTransactionsLoading}
            />
          </div>
        )}
      </div>

      <Modal
        isOpen={isAdjustModalOpen}
        onClose={() => setIsAdjustModalOpen(false)}
        title={`Adjust Stock: ${selectedItem?.product_name}`}
      >
        {selectedItem && (
          <StockAdjustmentModal
            item={selectedItem}
            onSubmit={handleAdjustStock}
            isLoading={adjustStockMutation.isPending}
          />
        )}
      </Modal>

      <Modal
        isOpen={isBulkModalOpen}
        onClose={() => setIsBulkModalOpen(false)}
        title="Bulk Update Stock"
      >
        <BulkUpdateModal
          inventory={inventoryData?.results || []}
          onSubmit={handleBulkUpdate}
          isLoading={bulkUpdateMutation.isPending}
        />
      </Modal>
    </div>
  );
};

export default InventoryPage;