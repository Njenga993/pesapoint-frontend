import React from 'react';
import { useForm, useWatch } from 'react-hook-form';
import type {SubmitHandler} from 'react-hook-form';
import type { Inventory } from '../../api/types';
import Button from '../ui/Button';

interface StockAdjustmentModalProps {
  item: Inventory;
  onSubmit: (data: { new_quantity: number; note: string }) => void;
  isLoading: boolean;
}

const StockAdjustmentModal: React.FC<StockAdjustmentModalProps> = ({ item, onSubmit, isLoading }) => {
  const { register, handleSubmit, formState: { errors }, control } = useForm({ // <--- FIX: Add 'control' here
    defaultValues: {
      adjustment: 0,
      note: '',
    },
  });

  // --- FIX: Pass the 'control' object to useWatch ---
  const adjustment = useWatch({ 
    control, // <--- THIS IS THE FIX
    name: 'adjustment' 
  });
  
  const currentStock = item.quantity;
  const newTotalStock = currentStock + adjustment;

  const onFormSubmit: SubmitHandler<{ adjustment: number; note: string }> = (data) => {
    const calculatedNewTotal = currentStock + data.adjustment;
    onSubmit({
      new_quantity: calculatedNewTotal,
      note: data.note,
    });
  };

  const isInvalidTotal = newTotalStock < 0;

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">Product</label>
        <p className="text-lg font-semibold">{item.product_name}</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Current Stock</label>
        <p className="text-2xl font-bold text-gray-900">{currentStock}</p>
      </div>

      <div>
        <label htmlFor="adjustment" className="block text-sm font-medium text-gray-700">
          Quantity to Add / Remove
        </label>
        <p className="text-xs text-gray-500 mb-1">
          Use a positive number to add stock (e.g., 10) or a negative number to remove stock (e.g., -5).
        </p>
        <input
          id="adjustment"
          type="number"
          {...register('adjustment', { 
            required: 'Adjustment amount is required', 
            valueAsNumber: true 
          })}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
        />
        {errors.adjustment && <p className="text-red-500 text-xs mt-1">{errors.adjustment.message}</p>}
      </div>

      <div className={`p-3 rounded-md ${isInvalidTotal ? 'bg-red-100' : 'bg-gray-100'}`}>
        <p className="text-sm font-medium text-gray-700">Adjustment Summary:</p>
        <p className="text-lg">
          {adjustment > 0 && <span className="text-green-600">Adding {adjustment} units.</span>}
          {adjustment < 0 && <span className="text-red-600">Removing {Math.abs(adjustment)} units.</span>}
          {adjustment === 0 && <span className="text-gray-600">No change in quantity.</span>}
        </p>
        <p className="text-xs text-gray-500">
          New total will be: <span className={`font-bold ${isInvalidTotal ? 'text-red-600' : ''}`}>{newTotalStock}</span>
          {isInvalidTotal && <span className="text-red-600 font-bold"> (Invalid: Stock cannot be negative)</span>}
        </p>
      </div>

      <div>
        <label htmlFor="note" className="block text-sm font-medium text-gray-700">Reason for Adjustment</label>
        <textarea
          id="note"
          rows={3}
          {...register('note')}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          placeholder="e.g., New shipment arrived, Damaged goods, Returned items"
        />
      </div>

      <div className="flex justify-end space-x-3 pt-4">
        <Button type="button" variant="secondary" onClick={() => { /* Handled by modal */ }}>
          Cancel
        </Button>
        <Button 
          type="submit" 
          disabled={isLoading || adjustment === 0 || isInvalidTotal}
          variant={isInvalidTotal ? 'danger' : 'primary'}
        >
          {isLoading ? 'Saving...' : 'Confirm Adjustment'}
        </Button>
      </div>
    </form>
  );
};

export default StockAdjustmentModal;