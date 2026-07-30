import type { Slot, Item } from './types.ts'
import { itemArray } from './items.ts'

export function SlotPicker({ slot, onSelect }: { slot: Slot; onSelect: (item: Item) => void }) {
  const items = itemArray.filter(item => item.slotType === slot)
  return (
    <div>
      {items.map(item => (
        <button key={item.itemID} onClick={() => onSelect(item)}>{item.displayName}</button>
      ))}
    </div>
  )
}