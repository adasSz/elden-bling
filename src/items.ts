import type { Item, Loadout } from './types'

const itemArray: Item[] = [
    {
        itemID: 'example1_id',
        displayName: 'Example Name 1',
        slotType: 'head',
        modelPath: 'placeholder',
        colour: 'red',
    },
    {
        itemID: 'example2_id',
        displayName: 'Example Name 2',
        slotType: 'head',
        modelPath: 'placeholder',
        colour: 'yellow',   
    },
    {
        itemID: 'example3_id',
        displayName: 'Example Name 3',
        slotType: 'chest',
        modelPath: 'placeholder',
        colour: 'blue',   
    },
    {
        itemID: 'example4_id',
        displayName: 'Example Name 4',
        slotType: 'weaponRight',
        modelPath: 'placeholder',
        colour: 'green',
    }
]

const customLoadout: Loadout = {head: itemArray.find(item => item.itemID === 'example1_id') ?? null, chest: null, arms: null, legs: null, weaponRight: null, weaponLeft: null}
console.log(customLoadout)