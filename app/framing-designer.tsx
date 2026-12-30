"use client";
import { useMemo, useState } from "react";
import { buildModel, configForWall, defaultSettings, makeSchedule, scheduleGroups, validate, wallOrder, type Settings, type WallId } from "./framing";
import { roofModel, tieEndClearance } from "./roof";
import { drawWallTechnical } from "./pdf/walls";
import { drawTieChamfer } from "./pdf/ties";
import { drawRoof } from "./pdf/roof";
import { drawEaves } from "./pdf/eaves";
import { svgCanvas } from "./pdf/svg";
import ConstructionDetails from "./construction-details";
import { generateFramingPdf, PDF_PARTS, type PdfPart } from "./framing-pdf";
import { drawSheathing, drawSheathingCuts, drawSheathingCutsContinued } from "./pdf/sheathing";
import { drawFloor, drawBathroom, drawBathroomDoor } from "./pdf/bathroom";
import { bathroomModel } from "./bathroom";
import { adjustmentFields } from "./specification";
import {drawRoofEnvelope,drawRoofEnvelopeCuts,drawRoofEnvelopeDetails,drawRoofBattens} from './pdf/roof-envelope';
import CladdingPage from "./cladding-page";
const completedWork = ['Slab', 'Dwarf wall', 'Timber framing', 'Wall and roof OSB', 'Roof insulation', 'Roof battens', 'Roof tiles', 'Building wrap', 'SWA laid and buried'] as const;

export default function FramingDesigner(){
 const [settings,setSettings]=useState<Settings>(defaultSettings);
 const [active,setActive]=useState<WallId>("front");
 const [view,setView]=useState("walls");
 const cfg=useMemo(()=>configForWall(settings,active),[settings,active]);
 const errors=[...wallOrder.flatMap(id=>validate(configForWall(settings,id))),...roofModel(settings).errors];
 const members=useMemo(()=>buildModel(cfg),[cfg]);
 const schedules=scheduleGroups(cfg,members).map(group=>({...group,rows:makeSchedule(cfg,group.members)}));
 const bathroom=bathroomModel(settings);
 const tieClearance=tieEndClearance(settings);
 const drawing=errors.length?'':view==='roof'?drawRoof(settings,11,PDF_PARTS[0].pageCount,svgCanvas()):drawWallTechnical(cfg,members,[1,3,5,8][wallOrder.indexOf(active)],PDF_PARTS[0].pageCount,svgCanvas());

 function exportAdjustedPdf(part: PdfPart, download: boolean){
  const pdf = generateFramingPdf(settings,part);
  const blob = new Blob([new Uint8Array(pdf)], {type:'application/pdf'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  if(download) link.download = PDF_PARTS.find(item=>item.id===part)!.filename;
  else {link.target = '_blank';link.rel = 'noopener';}
  document.body.append(link);link.click();link.remove();
  window.setTimeout(()=>URL.revokeObjectURL(url),300000);
 }
 return <main className="designer-shell">
 <header className="app-header"><div><p className="eyebrow">Garden room framing set</p><h1>Garden room drawings</h1></div><div className="header-actions">{PDF_PARTS.map(part=><div className="pdf-part" key={part.id}><strong>{part.label}</strong><div className="header-actions"><a className="primary-button" href={`${import.meta.env.BASE_URL}${part.filename}`} target="_blank" rel="noreferrer">Open PDF</a><a className="download-button" href={`${import.meta.env.BASE_URL}${part.filename}`} download>Download PDF</a></div></div>)}</div></header>
 <section className="build-progress" aria-labelledby="completed-work">
  <h2 id="completed-work">Completed</h2>
  <ul>{completedWork.map(item=><li key={item}><span aria-hidden="true">✓</span> {item}</li>)}</ul>
 </section>
 <details className="advanced"><summary>Advanced adjustments</summary><p>Overhangs are horizontal from outside wall framing to outside fascia faces, including 22 mm fascia thickness. Both PDFs use the default specification. Export either adjusted part below after changing the roof settings.</p><div className="advanced-grid">{adjustmentFields.map(([key,label,min,max,step])=><label className="field" key={key}><span>{label}</span><input type="number" min={min} max={max} step={step} value={Number.isFinite(settings[key])?settings[key]:''} onChange={e=>setSettings(s=>({...s,[key]:Number(e.target.value)}))}/></label>)}</div><div className="header-actions"><button onClick={()=>setSettings(defaultSettings())}>Reset defaults</button>{PDF_PARTS.map(part=><div className="pdf-part" key={part.id}><strong>{part.label}</strong><div className="header-actions">{['inline','download'].map(output=><button key={output} onClick={()=>exportAdjustedPdf(part.id,output==='download')} disabled={errors.length>0}>{output==='inline'?'Open adjusted PDF':'Download adjusted PDF'}</button>)}</div></div>)}</div><p>Wall dimensions, openings, California corners, two top plates, floor layers and stud grids are fixed in the garden-room specification.</p></details>
 {errors.length>0&&<div className="error-banner" role="alert">{errors.join(' ')}</div>}
 {errors.length===0&&tieClearance.projection>.01&&<p className="clearance-note" role="status"><strong>Tie-end chamfers:</strong> chamfer both top corners at {settings.roofPitch}°, removing {tieClearance.projection.toFixed(1)} mm vertically over {tieClearance.run.toFixed(1)} mm horizontally. Finished end depth: {tieClearance.remainingDepth.toFixed(1)} mm. Keep the underside flat. See the roof section for the cutting detail.</p>}
 <nav className="section-tabs" aria-label="Drawing sections">{['walls','roof','roof-envelope','sheathing','bathroom','cladding','details'].map(v=><button key={v} className={view===v?'active':''} onClick={()=>setView(v)}>{v==='walls'?'Wall elevations':v==='roof'?'Roof plan':v==='roof-envelope'?'Roof OSB / PIR':v==='sheathing'?'OSB sheathing':v==='bathroom'?'Floor / bathroom':v==='cladding'?'Cladding layout':'Construction details'}</button>)}</nav>
 {view==='bathroom'&&<section className="diagram-card"><h2>Bathroom enclosure to the roof</h2><p>Both 47 × 75 mm partitions continue to the underside of the sloping roof, enclosing storage above the retained flat bathroom ceiling at 2100 mm FFL. The lower head rail and bathroom doorway stay in place. Frame around the oak tie penetration. The cupboard door layout is undecided; the infill grid is an enclosure allowance, not a final cupboard opening or door cutting plan.</p><p>Roof infill adds approximately {bathroom.enclosureTimberMetres.toFixed(2)} m net of 47 × 75 mm stock before kerfs and waste, plus upper lining. Reconcile against the six received 4.2 m lengths and retained offcuts before purchasing; no cupboard doors or storage deck are allocated. Size the deck and its supports for the intended storage load separately.</p></section>}
 {view==='roof'&&<section className="diagram-card"><h2>Roof batten fixing schedule</h2><p>Ordered 11 October 2026: 100 × SPAX 220 mm screws and 100 × regular gold 140 mm screws. Quantities below are for the master-spec roof arrangement.</p><div className="table-wrap"><table><thead><tr><th>Screws</th><th>Use</th><th>Allocated</th><th>Remaining</th></tr></thead><tbody><tr><td>SPAX 220 mm</td><td>67° to roof plane (23° from perpendicular), tips upslope; through rafter-aligned battens, PIR and OSB into rafters: 30 main runs × 3 + 4 fly-rafter runs × 2.</td><td>98</td><td>2 spare</td></tr><tr><td>Regular gold 140 mm</td><td>Intermediate battens: 52 into OSB through PIR, plus one supplementary perpendicular screw on each of 34 rafter/fly-rafter runs at approximately 1444 mm downslope from the original ridge face.</td><td>86</td><td>14 spare</td></tr></tbody></table></div><p>Tile, starter-cleat and accessory fixings are separate from these two boxes.</p></section>}
 {view==='cladding'?<CladdingPage settings={settings}/>:view==='roof-envelope'?<>{[drawRoofEnvelope,drawRoofEnvelopeCuts,drawRoofEnvelopeDetails,drawRoofBattens].map((draw,i)=><section key={i} className="diagram-card shared-drawing" dangerouslySetInnerHTML={{__html:errors.length?'':draw(settings,15+i,PDF_PARTS[1].pageCount,svgCanvas())}}/>)}</>:view==='bathroom'?<>{[drawFloor,drawBathroom,drawBathroomDoor].map((draw,i)=><section key={i} className="diagram-card shared-drawing" dangerouslySetInnerHTML={{__html:errors.length?'':draw(settings,[19,9,10][i],PDF_PARTS[1].pageCount,svgCanvas())}}/>)}</>:view==='sheathing'?<>{[drawSheathing,drawSheathingCuts,drawSheathingCutsContinued].map((draw,i)=><section key={i} className="diagram-card shared-drawing" dangerouslySetInnerHTML={{__html:errors.length?'':draw(settings,2+i,PDF_PARTS[1].pageCount,svgCanvas())}}/>)}</>:view==='details'?<ConstructionDetails settings={settings}/>:<>{view==='walls'&&<nav className="wall-tabs" aria-label="Walls">{wallOrder.map(id=><button key={id} className={active===id?'active':''} onClick={()=>setActive(id)}>{settings.walls[id].name}</button>)}</nav>}<section className="diagram-card shared-drawing" dangerouslySetInnerHTML={{__html:drawing}}/>{view==='roof'&&errors.length===0&&<><section className="diagram-card shared-drawing" dangerouslySetInnerHTML={{__html:drawTieChamfer(settings,svgCanvas())}}/><section className="diagram-card shared-drawing" dangerouslySetInnerHTML={{__html:drawEaves(settings,14,PDF_PARTS[1].pageCount,svgCanvas())}}/></>}{view==='walls'&&schedules.map(group=><details className="schedule" key={group.name}><summary>{cfg.name}{cfg.gable?` — ${group.name.toLowerCase()}`:''} cutting schedule</summary>{cfg.gable&&group.name==='Gable'&&<p>Rafters show overall board length (see detail page 13). Other angled cuts show long side (short side), in mm.</p>}<div className="table-wrap"><table><thead><tr><th>Component</th><th>Quantity</th><th>Cut length (mm)</th><th>Section / notes</th></tr></thead><tbody>{group.rows.map((r,i)=><tr key={i}><td>{r.type}</td><td>{r.qty}</td><td>{r.lengthLabel}</td><td>{r.section}</td></tr>)}</tbody></table></div></details>)}</>}
 </main>;
}

