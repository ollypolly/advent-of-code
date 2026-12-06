export const colors = ["r", "o", "y", "g", "b", "v", "?"] as const;
export type Color = (typeof colors)[number];
export type Barcode = Color[];
export type Barcodes = Barcode[];

export type MinInstructions = number;
