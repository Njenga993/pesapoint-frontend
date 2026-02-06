import React from 'react'; // FIX: Removed unused useState
import { useForm, useFieldArray } from 'react-hook-form';
import type {SubmitHandler} from 'react-hook-form';
import type { Inventory, BulkUpdatePayload } from '../../api/types';
import Button from '../ui/Button';

interface BulkUpdateModalProps {
  inventory: Inventory[];
  onSubmit: (data: BulkUpdatePayload[]) => void;
  isLoading: boolean;
}

const BulkUpdateModal: React.FC<BulkUpdateModalProps> = ({ inventory, onSubmit, isLoading }) => {
  const { control, handleSubmit, register } = useForm<{ updates: BulkUpdatePayload[] }>({
    defaultValues: {
      updates: inventory.map(item => ({
        product_id: item.product,
        quantity: item.quantity,
      })),
    },
  });

  const { fields } = useFieldArray({
    control,
    name: 'updates',
  });

  const onFormSubmit: SubmitHandler<{ updates: BulkUpdatePayload[] }> = (data) => {
    onSubmit(data.updates);
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4 max-h-96 overflow-y-auto">
      {fields.map((field, index: number) => { // FIX: Added type to index
        const item = inventory[index];
        return (
          <div key={field.id} className="flex items-center space-x-3 p-3 border rounded">
            <span className="flex-1 font-medium">{item.product_name}</span>
            <input
              type="number"
              {...register(`updates.${index}.quantity`, { valueAsNumber: true })}
              className="w-24 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            />
            <input type="hidden" {...register(`updates.${index}.product_id`)} value={item.product} />
          </div>
        );
      })}
      <div className="flex justify-end space-x-3 pt-4">
        <Button type="button" variant="secondary" onClick={() => { /* handle close via modal */ }}>
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? 'Updating...' : 'Update All'}
        </Button>
      </div>
    </form>
  );
};

export default BulkUpdateModal;