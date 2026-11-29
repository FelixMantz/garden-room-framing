import { configForWall, type Settings } from './framing';
export const BATHROOM={width:1500,depth:800,partition:75,lining:12.5,door:686,doorHeight:1981,doorThickness:35,doorLining:30,doorGap:3,fittingGap:2.5,undercut:10,basinWidth:500,basinDepth:300,basinLeft:105,toiletProjection:600,toiletWidth:400,toiletRear:235,timberThickness:47};
export function bathroomModel(s:Settings){
 const b=BATHROOM,dx=(s.brickInternalLength-s.internalLength)/2,dy=(s.brickInternalDepth-s.internalDepth)/2;
 // Plan datum = rear-left inside brick corner. Y increases towards front.
 const rightStud=s.brickInternalLength-dx,rearStud=dy,rightFinish=rightStud-b.lining,rearFinish=rearStud+b.lining;
 const leftFinish=rightFinish-b.width,frontFinish=rearFinish+b.depth;
 const leftInner=leftFinish-b.lining,leftOuter=leftInner-b.partition,frontInner=frontFinish+b.lining,frontOuter=frontInner+b.partition;
 const floorPir=s.layers[0].thickness,deck=s.layers[1].thickness,ffl=s.layers.reduce((a,l)=>a+l.thickness,0);
 const top=configForWall(s,'rear').frameBase+s.wallHeight;
 const soleTop=b.timberThickness,plateBottom=top-b.timberThickness;
 const roughWidth=b.door+2*(b.doorGap+b.doorLining+b.fittingGap);
 // Latch lining fixes to the long-wall end stud plus an adjacent rotated stud.
 const doorEnd=frontInner,doorStart=doorEnd-roughWidth;
 const hingePostStart=doorStart-b.timberThickness;
 const cornerPosts=[{x:leftOuter,y:frontInner,w:b.timberThickness,h:b.partition},{x:leftOuter+b.timberThickness,y:frontInner,w:b.partition,h:b.timberThickness}];
 const leafStart=doorStart+b.fittingGap+b.doorLining+b.doorGap;
 const roughHead=ffl+b.undercut+b.doorHeight+b.doorGap+b.doorLining+b.fittingGap;
 // Roof enclosure is independent of the retained lower-wall head rail.
 const pitch=s.roofPitch*Math.PI/180,tan=Math.tan(pitch);
 const roofCfg=configForWall(s,'right'),ridgeY=s.brickInternalDepth/2;
 const roofUnderside=(y:number)=>roofCfg.frameBase+roofCfg.ridgeBottom-Math.max(0,Math.abs(y-ridgeY)-s.ridgeWidth/2)*tan;
 const frontRoofTop=roofUnderside(frontOuter),frontRoofShort=roofUnderside(frontInner);
 const sideRoofRear=roofUnderside(rearStud),sideRoofFront=roofUnderside(frontInner);
 const ceilingUnderside=ffl+2100;
 const upperStuds=[{x:0,w:47},{x:47,w:75},{x:400,w:47},{x:800,w:47},{x:1200,w:47},{x:rightStud-leftOuter-47,w:47}].map(p=>({...p,cut:Math.max(0,frontRoofTop-b.timberThickness-top),shortCut:Math.max(0,frontRoofShort-b.timberThickness-top)}));
 const sideUpperStuds=[389,frontInner-rearStud].map(x=>({x,w:x===389?47:75,shortCut:Math.max(0,roofUnderside(rearStud+x)-b.timberThickness-top),cut:Math.max(0,roofUnderside(rearStud+x+(x===389?47:75))-b.timberThickness-top)})).filter(p=>p.shortCut>0);
 const enclosureTimberMetres=(upperStuds.reduce((a,p)=>a+p.cut,0)+sideUpperStuds.filter(p=>p.x!==frontInner-rearStud).reduce((a,p)=>a+p.cut,0)+(rightStud-leftOuter)+(frontOuter-rearStud)/Math.cos(pitch))/1000;
 // Ties use the outer timber-frame datum; bathroom coordinates use inner brick faces.
 const frameLength=s.internalLength+2*s.studDepth,frameLeft=dx-s.studDepth;
 const tieCentres=Array.from({length:s.tieCount},(_,i)=>frameLength/2+(i-(s.tieCount-1)/2)*s.tieEvery*s.rafterCentres);
 const enclosureTies=tieCentres.map(x=>({x:x+frameLeft-leftOuter-s.tieWidth/2,w:s.tieWidth,bottom:top,depth:s.tieDepth})).filter(p=>p.x+p.w>0&&p.x<rightStud-leftOuter);
 const wideRightStart=Math.max(0,s.brickInternalLength-2400);
 const split=Math.min(leftOuter,wideRightStart),bottomRow=Math.max(frontOuter,s.brickInternalDepth-1200);
 // Start from the front / bottom; wide right-hand panels stop at the long sole.
 const zones=[{x:0,y:0,w:leftOuter,h:frontOuter},{x:0,y:frontOuter,w:split,h:bottomRow-frontOuter},{x:0,y:bottomRow,w:split,h:s.brickInternalDepth-bottomRow},{x:split,y:frontOuter,w:s.brickInternalLength-split,h:bottomRow-frontOuter},{x:split,y:bottomRow,w:s.brickInternalLength-split,h:s.brickInternalDepth-bottomRow},{x:leftInner,y:0,w:s.brickInternalLength-leftInner,h:frontInner},{x:leftOuter,y:doorStart,w:b.partition,h:roughWidth}];
 const panels:{id:string;x:number;y:number;w:number;h:number}[]=[];
 for(const z of zones)for(let y=z.y;y<z.y+z.h-.01;y+=1200)for(let x=z.x;x<z.x+z.w-.01;x+=2400)panels.push({id:`P${panels.length+1}`,x,y,w:Math.min(2400,z.x+z.w-x),h:Math.min(1200,z.y+z.h-y)});
 return {...b,frontRoofTop,frontRoofShort,sideRoofRear,sideRoofFront,ceilingUnderside,upperStuds,sideUpperStuds,enclosureTimberMetres,enclosureTies,roofUnderside,doorStart,doorEnd,hingePostStart,cornerPosts,roughWidth,leafStart,roughHead,headerCut:roughWidth+b.timberThickness,jambCut:roughHead-soleTop,crippleCut:plateBottom-roughHead-b.timberThickness,centreOffset:leafStart+b.door/2-(rearFinish+b.depth/2),dx,dy,rightStud,rearStud,rightFinish,rearFinish,leftFinish,frontFinish,leftInner,leftOuter,frontInner,frontOuter,floorPir,deck,ffl,top,soleTop,plateBottom,studCut:plateBottom-soleTop,frontLength:rightStud-leftOuter,sideLength:frontInner-rearStud,panels};
}

