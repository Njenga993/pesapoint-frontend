import React from 'react';
import type { InventoryTransaction } from '../../api/types';
import Table from '../ui/Table';
import styles from './TransactionHistoryTable.module.css'; // <--- IMPORT THE STYLES

// ... (getTransactionTypeBadge function remains the same) ...
const getTransactionTypeBadge = (type: string) => {
  const baseClasses = 'px-2 py-1 text-xs font-semibold rounded-full';
  switch (type) {
    case 'in':
      return <span className={`${baseClasses} bg-green-100 text-green-800`}>Stock In</span>;
    case 'out':
      return <span className={`${baseClasses} bg-red-100 text-red-800`}>Stock Out</span>;
    case 'adjust':
      return <span className={`${baseClasses} bg-yellow-100 text-yellow-800`}>Adjustment</span>;
    default:
      return <span className={`${baseClasses} bg-gray-100 text-gray-800`}>{type}</span>;
  }
};

interface TransactionHistoryTableProps {
  transactions: InventoryTransaction[];
  isLoading?: boolean;
}

const TransactionHistoryTable: React.FC<TransactionHistoryTableProps> = ({ transactions, isLoading }) => {
  const columns = [
    { key: 'created_at', label: 'Date & Time' },
    { key: 'product_name', label: 'Product' },
    { key: 'transaction_type', label: 'Type', render: (value: string) => getTransactionTypeBadge(value) },
    { key: 'quantity', label: 'Quantity Change', render: (value: number) => (
        <span className={`font-bold ${value > 0 ? 'text-green-600' : 'text-red-600'}`}>
          {value > 0 ? `+${value}` : value}
        </span>
      )
    },
    { key: 'note', label: 'Note' },
  ];

  return (
    <div>
      <h2 className={styles.header}>Transaction History</h2>
      <div className={styles.tableWrapper}>
        <Table
          data={transactions}
          columns={columns}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
};

export default TransactionHistoryTable;