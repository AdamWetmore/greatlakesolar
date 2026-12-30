// Logos in the scrolling strip on Home. Jacob approves every brand on this list.
// The files in public/brands come from each maker's own website or datasheet, in
// the maker's own colors. Their brand rules say not to recolor, crop or stretch
// them. `height` (px) evens out how big the logos look side by
// side, and `width` keeps each logo's shape.
export const brands: {
    file: string
    alt: string
    width: number
    height: number
}[] = [
    {
        file: 'heliene.svg',
        alt: 'Heliene solar panels',
        width: 154,
        height: 40,
    },
    {
        file: 'enphase.svg',
        alt: 'Enphase inverters and batteries',
        width: 185,
        height: 32,
    },
    { file: 'unirac.svg', alt: 'Unirac racking', width: 178, height: 34 },
    { file: 'qcells.svg', alt: 'Qcells solar panels', width: 140, height: 40 },
    {
        file: 'solaredge.svg',
        alt: 'SolarEdge inverters and batteries',
        width: 168,
        height: 34,
    },
    { file: 'ironridge.svg', alt: 'IronRidge racking', width: 234, height: 26 },
    { file: 'seg-solar.svg', alt: 'SEG Solar panels', width: 151, height: 40 },
    { file: 'solarpod.svg', alt: 'SolarPod racking', width: 192, height: 32 },
    {
        file: 'ja-solar.svg',
        alt: 'JA Solar panels for homes',
        width: 181,
        height: 32,
    },
]
