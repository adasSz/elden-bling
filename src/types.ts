type Slot = 'head' | 'chest' | 'arms' | 'legs' | 'weaponRight' | 'weaponLeft';

interface Item {
    itemID: string;
    displayName: string;
    slotType: Slot;
    modelPath: string;
    colour: string;
}

// type Loadout = {
//     head: Item | null;
//     chest: Item | null;
//     arms: Item | null;
//     legs: Item | null;
//     weaponRight: Item | null;
//     weaponLeft: Item | null;
// }

type Loadout = Record<Slot, Item | null>