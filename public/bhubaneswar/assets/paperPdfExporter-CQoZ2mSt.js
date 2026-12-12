import{c as P,a4 as $}from"./index-Bo1S-SAB.js";import{k as z}from"./vendor-math-CaapNIzq.js";/**
 * @license lucide-react v1.55.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S={name:"file-key",size:24,node:[["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M4 12v6",key:"bg1pfk"}],["path",{d:"M4 14h2",key:"1sf9f8"}],["path",{d:"M9.65 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v4",key:"d56i0q"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],aliases:["file-key-2"]};S.node;const N=P(S);function e(a){return a.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function k(a){const t=a.trim();return t?t.startsWith("http://")||t.startsWith("https://")||t.startsWith("/")?t:`/${t}`:""}function v(a,t){if(!a&&!t)return"";let i=(a||"").replace(/\*\*AI-Generated[^*]*\*\*:?/gi,"**Step-by-Step Solution:**").replace(/AI-Generated Solution:?/gi,"Step-by-Step Solution:");const m=new Set,f=/::::(?:LOCAL_IMG::)?((?:https?:\/\/[^\s:]+|\/?[^\s:]+?))(?:::\d+::\d+)?::::/g;let d;for(;(d=f.exec(i))!==null;)m.add(k(d[1]));const b=i.split(/::::(?:LOCAL_IMG::)?((?:https?:\/\/[^\s:]+|\/?[^\s:]+?))(?:::\d+::\d+)?::::/g);let p="";for(let n=0;n<b.length;n++){if(n%2===1){const r=k(b[n]);r&&(p+=`<div class="diagram-wrap"><img src="${e(r)}" alt="Figure" class="diagram-img" /></div>`);continue}const c=b[n];if(!c)continue;const h=/(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\$(?:\\.|[^$\n])+?\$|\\\([\s\S]+?\\\))/g;let g=0,u;for(;(u=h.exec(c))!==null;){u.index>g&&(p+=w(c.slice(g,u.index)));const r=u[0],s=r.startsWith("$$")||r.startsWith("\\["),o=r.startsWith("$$")||r.startsWith("\\[")||r.startsWith("\\(")?r.slice(2,-2):r.slice(1,-1);try{p+=z.renderToString(o.trim(),{displayMode:s,throwOnError:!1,strict:!1})}catch{p+=`<span class="math-fallback">${e(o)}</span>`}g=u.index+r.length}g<c.length&&(p+=w(c.slice(g)))}if(t){const n=k(t);n&&!m.has(n)&&(p+=`<div class="diagram-wrap"><img src="${e(n)}" alt="Figure" class="diagram-img" /></div>`)}return p}function w(a){let t=e(a);return t=t.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>"),t=t.replace(/\n/g,"<br/>"),t}function y(a){const t=(a.correctAnswer||"").trim();return t?a.options.length>0&&/^[A-D]$/i.test(t)?`(${t.toUpperCase()})`:t:"—"}function O(a,t,i,m="SCI-VERIFIED"){const f=a.reduce((s,o)=>s+(Number(o.positiveMarks)||4),0),b=`${t.watermarkText&&t.watermarkText!=="CONFIDENTIAL"?t.watermarkText:t.instituteName||"TheSCI Coach"} • ${m}`,p=t.instituteName||"THE SCI SOLCIELO INNOVACION PRIVATE LIMITED",n="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css",c={question_paper:"QUESTION PAPER BOOKLET",answer_key:"OFFICIAL ANSWER KEY & MARKING GRID",solutions_booklet:"ANSWER KEY & STEP-BY-STEP SOLUTIONS BOOKLET",master_copy:"FACULTY MASTER COPY (QUESTIONS + KEYS + SOLUTIONS)"},h=[];if(t.showSubjectSections){let s="";a.forEach((o,l)=>{const x=o.section?`${o.subject} — ${o.section}`:o.subject||"General",_=x!==s?x:void 0;s=x,h.push({sectionHeading:_,item:o,qNumber:l+1})})}else a.forEach((s,o)=>{h.push({item:s,qNumber:o+1})});const g=(t.instructions||"").split(`
`).map(s=>s.trim()).filter(Boolean),u=`
    <div class="answer-grid-section">
      <div class="section-banner">COMPACT ANSWER KEY GRID (${a.length} QUESTIONS • ${f} MARKS)</div>
      <div class="key-grid">
        ${a.map((s,o)=>`
          <div class="key-cell">
            <span class="key-qno">Q.${o+1}</span>
            <span class="key-ans">${e(y(s))}</span>
            <span class="key-marks">+${s.positiveMarks}/-${s.negativeMarks}</span>
          </div>`).join("")}
      </div>
    </div>
  `;let r="";return i==="answer_key"?r=`
      ${u}
      <div class="section-banner" style="margin-top: 16px;">QUESTION-WISE SUBJECT & TOPIC MAPPING</div>
      <table class="mapping-table">
        <thead>
          <tr>
            <th>Q.No</th>
            <th>Subject</th>
            <th>Chapter / Topic</th>
            <th>Question Type</th>
            <th>Answer Key</th>
            <th>Marks (+ / -)</th>
          </tr>
        </thead>
        <tbody>
          ${a.map((s,o)=>`
            <tr>
              <td class="mono"><strong>${o+1}</strong></td>
              <td>${e(s.subject)}</td>
              <td>${e(s.topic)}</td>
              <td>${e(s.type)}</td>
              <td class="mono key-strong">${e(y(s))}</td>
              <td class="mono">+${s.positiveMarks} / -${s.negativeMarks}</td>
            </tr>`).join("")}
        </tbody>
      </table>
    `:i==="solutions_booklet"?r=`
      ${u}
      <div class="section-banner" style="margin-top: 18px;">DETAILED STEP-BY-STEP SOLUTIONS</div>
      <div class="questions-container cols-1">
        ${h.map(({sectionHeading:s,item:o,qNumber:l})=>{const x=v(o.explanation||"Refer to standard derivation and official answer key above.");return`
              ${s?`<div class="subject-divider">SECTION: ${e(s.toUpperCase())}</div>`:""}
              <div class="q-block">
                <div class="q-header">
                  <span class="q-num">Q.${l}</span>
                  <span class="sol-key-pill">Answer: ${e(y(o))}</span>
                  <span class="q-meta">${e(o.subject)} • ${e(o.topic)}</span>
                </div>
                <div class="sol-body">${x}</div>
              </div>
            `}).join("")}
      </div>
    `:r=`
      <div class="questions-container ${t.columns===2?"cols-2":"cols-1"}">
        ${h.map(({sectionHeading:o,item:l,qNumber:x})=>{const _=v(l.question,l.diagramPath),T=l.options&&l.options.length>0?`<div class="opts-grid">
                  ${l.options.map((I,E)=>`
                    <div class="opt-item">
                      <span class="opt-label">(${String.fromCharCode(65+E)})</span>
                      <div class="opt-content">${v(I)}</div>
                    </div>`).join("")}
                </div>`:'<div class="numerical-space">Answer: ______________________</div>',C=i==="master_copy"?`<div class="master-sol-box">
                    <div class="master-sol-title">✓ Answer Key: ${e(y(l))}</div>
                    ${l.explanation?`<div class="sol-body">${v(l.explanation)}</div>`:""}
                  </div>`:"";return`
              ${o?`<div class="subject-divider">SECTION: ${e(o.toUpperCase())}</div>`:""}
              <div class="q-block">
                <div class="q-top-row">
                  <div class="q-stem-wrap">
                    <span class="q-num">${x}.</span>
                    <div class="q-stem">${_}</div>
                  </div>
                  ${t.showMarksPerQuestion?`<span class="q-marks">[+${l.positiveMarks}${l.negativeMarks>0?`, -${l.negativeMarks}`:""}]</span>`:""}
                </div>
                ${t.showSourceTags&&l.sourceLabel?`<div class="source-tag">${e(l.sourceLabel)}</div>`:""}
                ${T}
                ${C}
              </div>
            `}).join("")}
      </div>
      ${i==="question_paper"&&t.showRoughWorkSpace?'<div class="rough-work-box">SPACE FOR ROUGH WORK</div>':""}
    `,`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${e(t.paperTitle)} — ${c[i]}</title>
  <link rel="stylesheet" href="${n}" crossorigin="anonymous" />
  <style>
    @page {
      size: A4 portrait;
      margin: 12mm 12mm 14mm 12mm;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 0;
      font-family: 'Cambria', 'Georgia', 'Times New Roman', serif;
      font-size: ${t.fontSizePt}pt;
      line-height: 1.45;
      color: #111827;
      background: #ffffff;
    }
    .screen-toolbar {
      position: sticky;
      top: 0;
      z-index: 999;
      background: #0f172a;
      color: #f8fafc;
      padding: 10px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 13px;
      border-bottom: 1px solid #334155;
    }
    .screen-toolbar .btn-row { display: flex; gap: 10px; align-items: center; }
    .screen-btn {
      background: #2563eb;
      color: #fff;
      border: none;
      border-radius: 6px;
      padding: 7px 14px;
      font-weight: 700;
      font-size: 12px;
      cursor: pointer;
    }
    .screen-btn.secondary { background: #334155; }
    .page-sheet {
      max-width: 210mm;
      margin: 0 auto;
      padding: 10mm 12mm;
      position: relative;
    }
    @media print {
      .screen-toolbar { display: none !important; }
      .page-sheet { max-width: 100%; padding: 0; margin: 0; }
    }
    .watermark {
      position: fixed;
      top: 46%;
      left: 50%;
      transform: translate(-50%, -50%) rotate(-32deg);
      font-size: 54pt;
      font-weight: 900;
      color: rgba(15, 23, 42, 0.045);
      white-space: nowrap;
      pointer-events: none;
      z-index: 0;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      font-family: system-ui, sans-serif;
    }
    .paper-header {
      border: 1.8px solid #111827;
      padding: 10px 14px;
      margin-bottom: 10px;
      text-align: center;
      position: relative;
      z-index: 1;
    }
    .inst-name {
      font-size: 16pt;
      font-weight: 900;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      margin: 0;
    }
    .inst-sub {
      font-size: 9.5pt;
      color: #374151;
      margin-top: 2px;
    }
    .paper-title-bar {
      margin-top: 7px;
      padding-top: 6px;
      border-top: 1px solid #111827;
      font-size: 12pt;
      font-weight: 800;
    }
    .doc-badge {
      display: inline-block;
      margin-top: 4px;
      padding: 2px 10px;
      background: #111827;
      color: #ffffff;
      font-size: 8.5pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      font-family: system-ui, sans-serif;
    }
    .meta-strip {
      display: flex;
      justify-content: space-between;
      border-top: 1px dashed #6b7280;
      margin-top: 8px;
      padding-top: 5px;
      font-size: 9.5pt;
      font-weight: 700;
      font-family: system-ui, sans-serif;
    }
    .candidate-box {
      display: grid;
      grid-template-columns: 2fr 1.2fr 1fr;
      gap: 8px;
      border: 1px solid #111827;
      padding: 7px 10px;
      margin-bottom: 10px;
      font-size: 9.5pt;
      font-family: system-ui, sans-serif;
    }
    .instructions-box {
      border: 1px solid #374151;
      padding: 7px 12px;
      margin-bottom: 12px;
      font-size: 9pt;
    }
    .instructions-box h4 {
      margin: 0 0 4px 0;
      font-size: 9.5pt;
      text-transform: uppercase;
      font-family: system-ui, sans-serif;
    }
    .instructions-box ul {
      margin: 0;
      padding-left: 16px;
    }
    .instructions-box li { margin-bottom: 2px; }
    .questions-container.cols-2 {
      column-count: 2;
      column-gap: 18px;
      column-rule: 0.8px solid #d1d5db;
    }
    .questions-container.cols-1 {
      column-count: 1;
    }
    .subject-divider {
      column-span: all;
      background: #f3f4f6;
      border-top: 1.5px solid #111827;
      border-bottom: 1.5px solid #111827;
      padding: 4px 10px;
      margin: 12px 0 8px 0;
      font-weight: 800;
      font-size: 10pt;
      letter-spacing: 0.05em;
      font-family: system-ui, sans-serif;
    }
    .q-block {
      break-inside: avoid;
      page-break-inside: avoid;
      margin-bottom: 11px;
      padding-bottom: 8px;
      border-bottom: 0.5px dotted #d1d5db;
      position: relative;
      z-index: 1;
    }
    .q-top-row {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 6px;
    }
    .q-stem-wrap {
      display: flex;
      align-items: flex-start;
      gap: 5px;
      flex: 1;
    }
    .q-num {
      font-weight: 800;
      min-width: 20px;
    }
    .q-stem { flex: 1; }
    .q-marks {
      font-size: 8.5pt;
      font-weight: 700;
      color: #374151;
      white-space: nowrap;
      font-family: system-ui, sans-serif;
    }
    .source-tag {
      font-size: 8pt;
      color: #6b7280;
      font-style: italic;
      margin-left: 24px;
      margin-top: 2px;
    }
    .opts-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4px 10px;
      margin-top: 6px;
      margin-left: 22px;
    }
    .cols-2 .opts-grid {
      grid-template-columns: 1fr;
      gap: 3px;
    }
    .opt-item {
      display: flex;
      align-items: flex-start;
      gap: 5px;
    }
    .opt-label {
      font-weight: 700;
      min-width: 20px;
    }
    .opt-content { flex: 1; }
    .numerical-space {
      margin-top: 6px;
      margin-left: 22px;
      font-size: 9pt;
      color: #374151;
      font-style: italic;
    }
    .diagram-wrap {
      margin: 6px 0;
      text-align: center;
    }
    .diagram-img {
      max-width: 100%;
      max-height: 170px;
      object-fit: contain;
    }
    .section-banner {
      background: #111827;
      color: #ffffff;
      padding: 5px 10px;
      font-size: 9.5pt;
      font-weight: 800;
      letter-spacing: 0.05em;
      font-family: system-ui, sans-serif;
      margin-bottom: 8px;
    }
    .key-grid {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 6px;
      margin-bottom: 12px;
    }
    .key-cell {
      border: 1px solid #9ca3af;
      padding: 4px 6px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 9pt;
      font-family: system-ui, sans-serif;
    }
    .key-qno { font-weight: 700; color: #374151; }
    .key-ans { font-weight: 900; color: #047857; }
    .key-marks { font-size: 7.5pt; color: #6b7280; }
    .mapping-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 9pt;
      font-family: system-ui, sans-serif;
    }
    .mapping-table th, .mapping-table td {
      border: 1px solid #cbd5e1;
      padding: 5px 8px;
      text-align: left;
    }
    .mapping-table th { background: #f1f5f9; font-weight: 800; }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
    .key-strong { font-weight: 800; color: #047857; }
    .q-header {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 4px;
      font-family: system-ui, sans-serif;
      font-size: 9.5pt;
    }
    .sol-key-pill {
      background: #ecfdf5;
      border: 1px solid #6ee7b7;
      color: #065f46;
      padding: 1px 7px;
      border-radius: 4px;
      font-weight: 800;
      font-size: 8.5pt;
    }
    .q-meta { color: #6b7280; font-size: 8.5pt; }
    .sol-body { margin-left: 22px; color: #1f2937; }
    .master-sol-box {
      margin-top: 6px;
      margin-left: 22px;
      padding: 6px 8px;
      border-left: 3px solid #059669;
      background: #f8fafc;
      font-size: 9pt;
    }
    .master-sol-title {
      font-weight: 800;
      color: #065f46;
      margin-bottom: 3px;
      font-family: system-ui, sans-serif;
    }
    .rough-work-box {
      margin-top: 18px;
      border: 1px dashed #6b7280;
      height: 110px;
      padding: 6px 10px;
      font-size: 8.5pt;
      font-weight: 700;
      color: #6b7280;
      text-align: center;
      font-family: system-ui, sans-serif;
    }
  </style>
</head>
<body>
  <div class="screen-toolbar">
    <div>
      <strong>${e(t.paperTitle)}</strong> • ${c[i]} (${a.length} Qs • ${f} Marks)
    </div>
    <div class="btn-row">
      <button class="screen-btn" onclick="window.print()">Save as PDF / Print</button>
      <button class="screen-btn secondary" onclick="window.close()">Close Preview</button>
    </div>
  </div>

  <div class="page-sheet">
    <div class="watermark">${e(b)}</div>

    <div class="paper-header">
      <h1 class="inst-name">${e(t.instituteName||p)}</h1>
      ${t.instituteSubtitle?`<div class="inst-sub">${e(t.instituteSubtitle)}</div>`:""}
      <div class="paper-title-bar">${e(t.paperTitle)}</div>
      <div class="doc-badge">${c[i]}</div>
      <div class="meta-strip">
        <span>Paper Code: ${e(t.examCode||"STD-01")}</span>
        <span>Date: ${e(t.dateLabel)}</span>
        <span>Duration: ${t.durationMinutes} Mins</span>
        <span>Total Questions: ${a.length}</span>
        <span>Max. Marks: ${f}</span>
        <span>License ID: ${e(m)}</span>
      </div>
    </div>

    ${i==="question_paper"&&t.showCandidateBox?`<div class="candidate-box">
            <div><strong>Candidate Name:</strong> ____________________________________</div>
            <div><strong>Roll / Reg. No:</strong> ____________________</div>
            <div><strong>Batch / Centre:</strong> ______________</div>
          </div>`:""}

    ${i==="question_paper"&&g.length>0?`<div class="instructions-box">
            <h4>General Instructions</h4>
            <ul>
              ${g.map(s=>`<li>${e(s)}</li>`).join("")}
            </ul>
          </div>`:""}

    ${r}
    <div class="doc-footer">
      ${e(p)} • Traceable Institutional Copy (${e(m)}) • Unauthorized redistribution or bulk scraping is strictly prohibited.
    </div>
  </div>

  <script>
    window.addEventListener('load', function () {
      var imgs = Array.prototype.slice.call(document.images || []);
      var waitImgs = imgs.map(function (img) {
        if (img.complete) return Promise.resolve();
        return new Promise(function (resolve) {
          img.onload = resolve;
          img.onerror = resolve;
          setTimeout(resolve, 2500);
        });
      });
      Promise.all(waitImgs).then(function () {
        setTimeout(function () { window.print(); }, 250);
      });
    });
  <\/script>
</body>
</html>`}function D(a,t,i){if(!a||a.length===0){$.error("Add at least 1 question to export a PDF.");return}const m=`SCI-${Date.now().toString(36).toUpperCase().slice(-6)}`,f=O(a,t,i,m),d=window.open("","_blank");if(d&&!d.closed){d.document.open(),d.document.write(f),d.document.close(),$.success(i==="question_paper"?'Question Paper PDF ready — choose "Save as PDF" in the print dialog.':i==="answer_key"?'Separate Answer Key PDF ready — choose "Save as PDF" in the print dialog.':i==="solutions_booklet"?'Detailed Solutions Booklet PDF ready — choose "Save as PDF".':'Master Copy PDF ready — choose "Save as PDF".');return}const b=new Blob([f],{type:"text/html;charset=utf-8"}),p=URL.createObjectURL(b),n=document.createElement("a"),c=(t.paperTitle||"paper").toLowerCase().replace(/[^a-z0-9]+/g,"-");n.href=p,n.download=`${c}-${i}.html`,document.body.appendChild(n),n.click(),document.body.removeChild(n),URL.revokeObjectURL(p),$.info("Popup blocked — downloaded printable master file directly.")}export{N as F,D as e};
