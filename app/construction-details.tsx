"use client";
import React, { useState } from 'react';
import { drawWindowCill } from './pdf/window-cill';
import { WINDOW_CILL_DEFAULTS, windowCillModel } from './window-cill';
import type { Settings } from './framing';
import { PDF_PARTS } from './framing-pdf';
import { drawSheathingDetails } from './pdf/sheathing';
import { svgCanvas } from './pdf/svg';
import { drawLowerWall } from './pdf/lower-wall';
import { wallBattenPlan } from './cladding-battens';
import { CLADDING_ORDER, CLADDING_GOODS, CLADDING_DELIVERY } from './cladding';
import { drawWiringWall, drawWiringCeiling, drawWiringBathroom } from './pdf/wiring';
import { MAIN_DOWNLIGHT as mainLight, BATHROOM_DOWNLIGHT as bathroomLight } from './wiring';
import { WALL_SERVICES } from './wall-services';
import { roofEnvelope } from './roof-envelope';
import { FASCIA, fasciaPlan } from './fascia';
import { drawBoxEnd, drawFascia } from './pdf/fascia';

export default function ConstructionDetails({settings}:{settings:Settings}){
  const [options, setOptions] = useState(WINDOW_CILL_DEFAULTS);
  const m = windowCillModel(settings, options);
  const battens = wallBattenPlan(settings);
  const roof = roofEnvelope(settings);
  const fascia = fasciaPlan(settings);
  return <>
    <section className="diagram-card" aria-label="Fascia and bargeboard specification and cutting plan">
      <h2>Roofline cutting and flush box ends</h2>
      <p>White 200 × 18 mm lipped uPVC fascia and bargeboards. Cut one {fascia.eavesHalf.toFixed(0)} mm eaves half and one {fascia.blankLength.toFixed(1)} mm main barge blank from each of four 5 m boards, leaving {fascia.remaining.toFixed(1)} mm per board after two 3 mm kerfs. The two supported eaves joints stay centred. Retain the structural 22 mm set-out and check installed lengths and movement gaps before cutting.</p>
      <div className="shared-drawing" dangerouslySetInnerHTML={{__html:drawFascia(settings,26,PDF_PARTS[1].pageCount,svgCanvas())}}/>
      <p>Use one 1250 × 450 × 18 mm box-end board for four {FASCIA.boxBlankLength} mm crosscuts. Preserve its horizontal lower lip and level it with the eaves fascia bottom. Plumb-cut the bargeboard to finish at the uphill edge of the box end, with both faces flush. Support both board ends and retain the supplier’s movement clearance at the plumb joint. Fit one external corner cover over the full plumb splice. Notch its return leg above the lower closure for bargeboard clearance and keep both legs intact at the foot to wrap the closure. Alternatively, fit a corner cover with a local rebate in one leg where the barge enters, keeping the full angle below. Fit the flat 9 mm soffit on the lip and close the back of the box under the sloping gable soffit with a supported 18 mm fascia offcut. Scribe the splice and any lip relief after dry-fitting one corner.</p>
      <div className="shared-drawing" dangerouslySetInnerHTML={{__html:drawBoxEnd(settings,27,PDF_PARTS[1].pageCount,svgCanvas())}}/>
      <p>Solid soffits use four 200 × 9 mm × 5 m boards. The measured membrane gap and provisional cladding build-up give {fascia.soffitDepth} mm exposed. Allow for the actual lip seat when ripping. The measured return geometry puts the sloping soffit about {fascia.soffitStep.toFixed(0)} mm higher at the cladding line. Check this step with the installed panels.</p>
      <p>Selected Roofline stock: <a href="https://www.tradesuperstoreonline.co.uk/products/new-white-fascia-board-150mm-5m-length?variant=55090638422391">four fascia boards</a>, <a href="https://www.tradesuperstoreonline.co.uk/products/white-box-end-fascia-board-450mm-1-25m-length-1">one box-end blank</a>, <a href="https://www.tradesuperstoreonline.co.uk/products/9mm-soffit-board-white">four 200 mm soffit boards</a>, <a href="https://www.tradesuperstoreonline.co.uk/products/external-90-corner-trim-in-white">external corner covers</a> for four eaves corners and four notched box-end splices, plus <a href="https://www.tradesuperstoreonline.co.uk/products/white-fascia-double-ended-joining-trim-450mm-length">two straight trims</a> to split for the eaves joints and shaped apex covers after checking one apex. Dry-fit the corner profiles before cutting any pieces from shared stock. Allow two boxes of white 65 mm fascia nails, 40 mm soffit pins and compatible trim silicone.</p>
    </section>
    <section className="diagram-card" aria-label="Roof batten cutting and ridge supports">
      <h2>Roof battens, starter cleat and ridge caps</h2>
      <p>Cut {roof.battenCount} slope battens, 25 × 50 × 2000 mm, square at both ends: 30 per slope for the default framing. One layer only, directly above the roof membrane. The measured engaged tile edge to starter-cleat abutment leg is 65 mm parallel to the roof slope; the leg butts against the square batten end.</p>
      <p>Four of the 60 slope battens form the gable-edge runs, one above each fly rafter. Lay them flat, 50 mm wide and 25 mm deep above the membrane/PIR. Their outer faces and the tall outer legs of the barge soaker trays are flush with the nominal PIR/roof gable edges; the OSB retains its 3 mm expansion setback. Fascia/barge boards sit outside those edges. Fix through these battens on the fly-rafter centre lines. Fit soakers and covers to SupaLite installation guide page 33 and the CGI video at 2:50.</p>
      <p>Retain the tile nose 62 mm beyond the PIR plumb face: originally 40 mm beyond the 22 mm framing allowance, now {fascia.retainedTileProjection} mm beyond the selected 18 mm fascia. Upper PIR run {roof.pirTopRun.toFixed(1)} mm; batten underside ends {roof.eavesSetback.toFixed(1)} mm upslope of the PIR eaves edge. With 2000 mm cuts, ridge setback is approximately {roof.ridgeSetback.toFixed(1)} mm per slope; place the eaves first and absorb fitting differences at the ridge.</p>
      <p>Ridge caps approximately 150 mm wide horizontally, extending 75 mm each side. Fit two longitudinal 25 × 50 mm support battens, one per slope, laid flat (50 mm along slope, 25 mm deep) on top of the tiles. Screw through the tiles into the upper ends of the slope battens; fix cap to these supports. Fit support positions to the actual cap profile, retain sound timber beyond fixings, and splice only over supporting slope battens. Preserve drainage and the ventilation outlet through the purchased Rooftec ridge roll; use compatible weatherproof accessory fixings.</p>
      <p>Received stock is 36 × 4.8 m, rather than the catalogue's 4.2 m. Two 2000 mm cuts per length use {roof.stockForSlope} lengths (120 m installed at default). Reserve {roof.stockForRidge} further lengths for the two full ridge support runs ({roof.ridgeSupportMetres.toFixed(3)} m combined before splice cuts), leaving {roof.battenStockReserve} full lengths plus offcuts for verges, defects and fitting. Preserve the separate wall-stock allocation.</p>
    </section>
    <section className="diagram-card" aria-label="Wiring diagrams">
      <h2>Electrical and network wiring</h2>
      <p><strong>Installed supply cable.</strong> The 16 mm² three-core SWA is laid and buried in the services trench. Retain the cable and its route. The design assumes approximately 55 m. The proposed 50 A rating depends on the electrician’s checks of maximum demand, voltage drop and fault protection.</p>
      <p><strong>Vaulted roof.</strong> Fix 12.5 mm plasterboard directly to the rafters with no separate roof service void. The routes shown are schematic. Rafter crossings require structural checks before drilling.</p>
      <p>Internal wall elevations, vaulted ceiling, separate bathroom ceiling, with electrical and network routes and a key on each page. One line per cable. Proposed fitting positions need confirming before first fix.</p>
      <p>Seven recessed white {mainLight.model} dimmable tilt downlights, set to {mainLight.power} W ({mainLight.lumens} lm each). Centre each row halfway from its finished eaves to the ridge and tilt the {mainLight.beam}° beam to point straight down on the 25° roof. Cut-outs are {mainLight.cutout} mm. Use a consistent colour setting across the main group.</p>
      <p>S-NET is a single white 13 A switched socket inside the recessed compartment behind the plasterboard access door. Feed it from ring-connected S1 with one unfused 2.5 mm² T&amp;E spur. Mount it on an internal side in its own enclosed back box; the socket symbol is projected at 1560 mm FFL. Keep mains terminals enclosed and segregated from data cabling.</p>
      <p>Bathroom lights B1 and B2 use the same white {mainLight.model} downlights, set to {bathroomLight.power} W ({bathroomLight.lumens} lm) each and aimed straight down from the flat ceiling. Use the supplied bezels for IP65 and {mainLight.cutout} mm cut-outs. The lights are centred across the 800 mm finished width (400 mm from each long wall), with centres 375 mm and 1125 mm along the 1500 mm finished length. Both are on the existing lighting circuit and switch together from pull-cord SW-B. Loop 1.5 mm² T&amp;E from B1 to B2, with the mains inputs connected in parallel.</p>
      <p>Order ten identical downlights for seven main-room fittings, two bathroom fittings and one complete replacement spare.</p>
      <p>Bathroom fan BF: Xpelair Contour C4TSR with solid square cover, mounted on the right external wall above the toilet at 1950 mm FFL. B-F is an accessible double-pole switched fused connection unit with a 3 A fuse, upstream of BOTH bathroom lights and the fan. Its load side supplies the fan permanent live/neutral and pullcord SW-B; SW-B supplies both lights and the fan trigger from that same fused feed. Switching B-F OFF disconnects both lights and the fan, including the trigger. Leave B-F ON normally and use SW-B for daily control. Use high speed (21 L/s), 30-minute overrun and a 100 mm sleeve terminating outside the cladding.</p>
      {(['front','rear','left','right'] as const).map(id=><details key={id}><summary>{id} wall — internal wiring view</summary><div className="shared-drawing" dangerouslySetInnerHTML={{__html:drawWiringWall(settings,id,1,1,svgCanvas())}}/></details>)}
      {[['Vaulted ceiling',drawWiringCeiling],['Bathroom ceiling and partitions',drawWiringBathroom]].map(([label,draw])=><details key={String(label)}><summary>{String(label)}</summary><div className="shared-drawing" dangerouslySetInnerHTML={{__html:(draw as typeof drawWiringCeiling)(settings,1,1,svgCanvas())}}/></details>)}
    </section>
    <section className="diagram-card" aria-label="Socket band and wall PIR cutting allowance">
      <h2>Socket band and wall PIR</h2>
      <p>The {WALL_SERVICES.bandHeight} mm-high band uses {WALL_SERVICES.servicePir} mm PIR, leaving a {settings.studDepth-WALL_SERVICES.servicePir} mm warm-side recess. Its underside is {WALL_SERVICES.bandBottom} mm and top {WALL_SERVICES.bandTop} mm above FFL, centred on the {WALL_SERVICES.centre} mm socket height. Retain {WALL_SERVICES.mainPir} mm PIR elsewhere.</p>
      <p>An {WALL_SERVICES.boxEnvelopeHeight} mm-high box envelope leaves 21 mm above and below. Check the actual box and cable bend radius; widen pockets locally for cable entries, switches and controls, and maintain the sealed VCL.</p>
      <p>Default-frame cutting allowance for the one 2400 × 1200 × 70 mm board: cut thirteen 1200 × 180 mm blanks with 3 mm kerfs. Trim eleven blanks to 125 mm, retaining a 1200 × 50 mm strip from each for drops (13.2 m total). Reserve the other two blanks; each can yield three further 1200 × 50 mm strips (7.2 m combined). Nominal total for vertical strips: 20.4 m. Measure the completed bays and retain offcuts; adjusted framing may change this allowance. Widen vertical channels locally around backboxes.</p>
      <div className="shared-drawing" dangerouslySetInnerHTML={{__html:drawLowerWall(settings,1,PDF_PARTS[1].pageCount,svgCanvas())}}/>
    </section>
    <section className="diagram-card" aria-label="Window cill depth assessment">
      <h2>Window cill and wall section</h2>
      <p>Assess the 150 mm cill against the brown softwood-clad wall. The initial position puts the outer window-frame face flush with the outer OSB face; this installation depth remains provisional.</p>
      <div className="advanced-grid">
        <label className="field"><span>Cill depth (mm)</span><select value={options.cillDepth} onChange={e=>setOptions(o=>({...o,cillDepth:Number(e.target.value)}))}>{[95,150,180].map(n=><option key={n} value={n}>{n} mm</option>)}</select></label>
        <label className="field"><span>Frame face outside studs (mm)</span><input type="number" min={-30} max={45} value={options.frameOuterOffset} onChange={e=>setOptions(o=>({...o,frameOuterOffset:Number(e.target.value)}))}/></label>
        <label className="field"><span>Maximum cladding lap depth (mm)</span><input type="number" min={5} max={40} value={options.claddingEnvelope} onChange={e=>setOptions(o=>({...o,claddingEnvelope:Number(e.target.value)}))}/></label>
        <label className="field"><span>Trim proud of cladding (mm)</span><input type="number" min={0} max={25} value={options.trimProud} onChange={e=>setOptions(o=>({...o,trimProud:Number(e.target.value)}))}/></label>
      </div>
      <p role="status"><strong>{m.projection.toFixed(1)} mm projection beyond the finished face.</strong> {m.meetsTarget?'Meets':'Below'} the master-spec 40 mm target. Frame offsets: 0 = flush with studs; {m.osb} = flush with OSB. The PDF uses the provisional 32 mm lap envelope and 3 mm trim projection. Measure an overlapping sample before installation.</p>
      <button onClick={()=>setOptions(WINDOW_CILL_DEFAULTS)}>Reset cill assessment</button>
      <div className="shared-drawing" dangerouslySetInnerHTML={{__html:drawWindowCill(settings,13,PDF_PARTS[1].pageCount,svgCanvas(),options)}}/>
      <p>Supplier dimensions: <a href="https://www.modernupvcwindows.co.uk/img/extras/diagram-cill150.jpg" target="_blank" rel="noreferrer">150 mm cill section</a>. The frame and cill profiles are schematic; confirm the drip line and solid support before installation.</p>
    </section>
    <section className="diagram-card shared-drawing" aria-label="Labelled external corner construction detail"
    dangerouslySetInnerHTML={{__html:drawSheathingDetails(settings,5,PDF_PARTS[1].pageCount,svgCanvas())}}/>
    <section className="diagram-card" aria-label="D2D cladding timber order">
      <h2>D2D brown cladding and trim order — 25136</h2>
      <table><thead><tr><th>Section</th><th>Stock</th><th>Quantity</th><th>Budget</th></tr></thead><tbody>
        {CLADDING_ORDER.map(item=><tr key={item.section}><td><a href={item.url}>{item.section}</a></td><td>{item.length} m</td><td>{item.quantity}</td><td>£{(item.quantity*item.unit).toFixed(2)}</td></tr>)}
      </tbody></table>
      <p>Brown visible timber; concealed battens may be green treated. Goods £{CLADDING_GOODS.toFixed(2)} + delivery allowance £{CLADDING_DELIVERY.toFixed(2)} = <strong>£{(CLADDING_GOODS+CLADDING_DELIVERY).toFixed(2)} paid</strong>. Ordered 27 October 2026; awaiting delivery.</p>
      <p>Reserve four 4.8 m gravel boards for corners: two full-width and two ripped to nominal 78 mm. Each stock length yields two corner legs up to just under 2.4 m after kerf. Measure corner heights before cutting. The remaining five 100 mm boards provide 24 m for face trims to four windows and the entrance door; concealed liners are separate.</p>
      <p>The 100 mm face and return ripped to 78 mm form an L with equal 100 mm outside widths. Measure the actual timber: return width = face width minus thickness. Extend the featheredge into the concealed corner, giving approximately 36 mm cover on both faces behind the corner boards. Leave 10 mm between each concealed end and the perpendicular cladding. The trim bears against the lap high points, with no added rear gap, and projects 22 mm beyond the laps. Avoid crushing the boards when fixing; keep drainage open. Select straight, sound boards suitable for visible trim.</p>
      <p>Wall batten allowance: {battens.totalMetres.toFixed(1)} m of cut pieces, packed into {battens.stockForCuts} × 2.1 m lengths with 3 mm saw kerfs. Ordered 74 reclaimed painted lengths for £74, leaving {battens.orderLengths-battens.stockForCuts} before the additional butt-joint backing shown on the Cladding layout page. Includes gables, opening jambs and single 50 mm-wide corner battens; joins at the wall-head plates have framing behind them. Adjusted settings require recalculating the purchase quantity.</p>
      <p>Keep all 36 received 4.8 m battens reserved for the roof: 60 × 2000 mm slope pieces use 30 lengths, four further lengths are reserved for the two ridge support runs, and two remain for verge details and defects, alongside offcuts. No unconfirmed roof surplus has been deducted from the wall order. Check the reclaimed stock for old metal, sound condition, actual 25 × 50 mm section and suitable exterior-cavity durability/treatment. Paint alone does not establish treatment; use true 25 × 50 mm treated stock if unsuitable.</p>
      <p>The Cladding layout page allocates the 60 ordered featheredge lengths, including overlap, supported joints, gable cuts and saw kerfs. Fixings, preservative, head and plinth flashings, concealed liners and ventilated insect closures are additional. Ripping exposes core wood: protect the ripped edge with compatible preservative and brown exterior finish; this does not restore factory impregnation. Keep the cut edge concealed.</p>
    </section>
  </>;
}
