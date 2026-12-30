// Confirmed wall panels only. Roof insulation uses some of the same IDs.
export const CUT_WALL_OSB_IDS = [
 'F1','F2','F3','F4','FH1','FH2',
 'B1','B2','B3','B4','B5',
 'LB1','LB2','LB3','LB4','LU1','LU2','LU3','LU4',
 'RB1','RB2','RB3','RB4','RU1','RU2','RU3','RU4',
] as const;
const cutWallOsbIds:ReadonlySet<string>=new Set(CUT_WALL_OSB_IDS);
export const wallOsbLabel=(id:string)=>cutWallOsbIds.has(id)?`${id} [DONE]`:id;
