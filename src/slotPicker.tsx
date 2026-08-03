import type { Slot, Item } from './types.ts'
import { itemArray } from './items.ts'

interface SlotPickerProps {
    slot: Slot;
    onSelect: (item: Item) => void;
}

export function SlotPicker({ slot, onSelect }: SlotPickerProps) {
  const items = itemArray.filter(item => item.slotType === slot)
  return (
    <div>
      {items.map(item => (
        <button key={item.itemID} onClick={() => onSelect(item)}>{item.displayName}</button>
      ))}
    </div>
  )
}