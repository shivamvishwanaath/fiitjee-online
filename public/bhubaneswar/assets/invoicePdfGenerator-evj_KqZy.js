import{Q as L}from"./browser-5rsfrLP8.js";import{p as U,f as g,b as F}from"./adapters-Nm8mQNlf.js";const H="TheSCI Coach Academy",M="20AAMCT8016E1ZL",q="The SCI SolCielo Innovacion Pvt. Ltd., Ranchi, Jharkhand — 834001";function I(e){const n=typeof window<"u"&&window.location?.origin?window.location.origin:"https://coach.thesci.co";return e.public_pay_token?`${n}/pay/invoice/${encodeURIComponent(e.public_pay_token)}`:`${n}/pay/invoice/${encodeURIComponent(e.invoice_no||"pending")}`}function c(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function j(e){const n=e.subtotal_minor||Math.max(0,(e.total_amount_minor||0)-(e.gst_minor||0)),i=e.discount_minor||0,s=e.gst_minor||0,f=e.supply_type==="inter_state",a=e.cgst_minor||(f?0:Math.floor(s/2)),l=e.sgst_minor||(f?0:Math.ceil(s/2)),d=e.igst_minor||(f?s:0),r=e.total_amount_minor||0,t=e.paid_amount_minor||0,x=e.status==="void"?0:typeof e.balance_due_minor=="number"?e.balance_due_minor:Math.max(0,r-t);return{subtotal:n,discount:i,gst:s,isInter:f,cgst:a,sgst:l,igst:d,total:r,paid:t,balance:x}}function Y(e,n,i){const s=n.institute_name||H,f=n.gstin||M,a=n.address||q,l=U(f),d=I(e),r=j(e),t=Array.isArray(e.lines)?e.lines:[],x=t.length>0?t.map(v=>`
        <tr>
          <td class="item-desc">${c(v.description)}</td>
          <td class="mono muted">${c(v.sac_code||"999293")}</td>
          <td class="mono">${((v.tax_rate_bps||0)/100).toFixed(1)}%</td>
          <td class="mono right bold">${c(g(v.amount_minor))}</td>
        </tr>`).join(""):`
        <tr>
          <td colspan="4" class="empty-cell">No itemized lines recorded for this invoice.</td>
        </tr>`,p=r.isInter?`
      <div class="calc-row muted">
        <span>Integrated GST (IGST 18%):</span>
        <span class="mono">${c(g(r.igst))}</span>
      </div>`:`
      <div class="calc-row muted">
        <span>Central GST (CGST 9%):</span>
        <span class="mono">${c(g(r.cgst))}</span>
      </div>
      <div class="calc-row muted">
        <span>State GST (SGST 9%):</span>
        <span class="mono">${c(g(r.sgst))}</span>
      </div>`;return`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Tax Invoice ${c(e.invoice_no)}</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 12mm;
    }
    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    html, body {
      margin: 0;
      padding: 0;
      background: #ffffff;
      color: #0f172a;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, Arial, sans-serif;
      font-size: 12px;
      line-height: 1.45;
    }
    .invoice-page {
      width: 100%;
      max-width: 780px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .card {
      border: 1px solid #cbd5e1;
      border-radius: 10px;
      padding: 16px;
      background: #ffffff;
    }
    .card-muted {
      background: #f8fafc;
    }
    .header-grid {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 16px;
    }
    .eyebrow {
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #4f46e5;
      margin-bottom: 4px;
    }
    .inst-name {
      font-size: 16px;
      font-weight: 800;
      color: #0f172a;
      margin: 2px 0 4px;
    }
    .meta-line {
      font-size: 11px;
      color: #475569;
      margin: 2px 0;
    }
    .meta-line strong {
      color: #0f172a;
    }
    .mono {
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    }
    .muted { color: #64748b; }
    .bold { font-weight: 700; }
    .right { text-align: right; }
    .inv-right {
      text-align: right;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 8px;
      flex-shrink: 0;
    }
    .inv-label {
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #64748b;
    }
    .inv-no {
      font-size: 15px;
      font-weight: 800;
      color: #4f46e5;
    }
    .qr-box {
      padding: 5px;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      background: #ffffff;
      text-align: center;
    }
    .qr-box img {
      display: block;
      width: 78px;
      height: 78px;
      image-rendering: pixelated;
    }
    .qr-caption {
      font-size: 8.5px;
      color: #475569;
      margin-top: 3px;
      font-weight: 600;
    }
    .billed-grid {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 16px;
    }
    .section-label {
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      font-weight: 700;
      color: #64748b;
      margin-bottom: 4px;
    }
    .student-name {
      font-size: 14px;
      font-weight: 800;
      color: #0f172a;
      margin-bottom: 2px;
    }
    .receipt-tag {
      color: #059669;
      font-weight: 700;
      font-size: 11px;
      margin-top: 4px;
    }
    .table-wrap {
      border: 1px solid #cbd5e1;
      border-radius: 10px;
      overflow: hidden;
    }
    table {
      width: 100%;
      border-collapse: collapse;
    }
    thead tr {
      background: #f1f5f9;
      border-bottom: 1px solid #cbd5e1;
    }
    th {
      text-align: left;
      padding: 10px 14px;
      font-size: 11px;
      font-weight: 700;
      color: #475569;
    }
    td {
      padding: 11px 14px;
      font-size: 12px;
      border-top: 1px solid #e2e8f0;
      color: #0f172a;
    }
    .item-desc {
      font-weight: 600;
    }
    .empty-cell {
      text-align: center;
      color: #64748b;
      padding: 18px;
    }
    .calc-box {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .calc-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 12px;
    }
    .calc-divider {
      border-top: 1px solid #cbd5e1;
      margin: 4px 0;
    }
    .calc-total {
      font-size: 14px;
      font-weight: 800;
      color: #0f172a;
    }
    .calc-paid {
      color: #059669;
      font-weight: 700;
    }
    .calc-due {
      color: #dc2626;
      font-weight: 800;
    }
    .footer-grid {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 20px;
    }
    .words-value {
      font-size: 13px;
      font-weight: 700;
      color: #0f172a;
      margin: 2px 0 4px;
    }
    .pay-link-note {
      font-size: 10px;
      color: #475569;
      word-break: break-all;
    }
    .signatory {
      text-align: right;
      min-width: 170px;
      flex-shrink: 0;
    }
    .sign-line {
      margin-top: 28px;
      padding-top: 5px;
      border-top: 1px solid #94a3b8;
      font-size: 11px;
      font-weight: 700;
      color: #0f172a;
    }
  </style>
</head>
<body>
  <div class="invoice-page">
    <div class="card card-muted header-grid">
      <div>
        <div class="eyebrow">TAX INVOICE · ORIGINAL FOR RECIPIENT (CGST RULE 46)</div>
        <div class="inst-name">${c(s)}</div>
        <div class="meta-line">GSTIN: <strong class="mono">${c(f)}</strong> · Place of Supply: <strong>${c(l)}</strong></div>
        <div class="meta-line">${c(a)}</div>
        <div class="meta-line">SAC: <strong class="mono">999293</strong> (Commercial Training &amp; Coaching Services)</div>
      </div>
      <div class="inv-right">
        <div>
          <div class="inv-label">INVOICE NO</div>
          <div class="inv-no mono">${c(e.invoice_no)}</div>
          <div class="meta-line">FY: ${c(e.fy)} | Status: <strong>${c(String(e.status||"").toUpperCase())}</strong></div>
        </div>
        ${i?`<div class="qr-box">
                 <img src="${i}" alt="Scan to view and pay online" />
                 <div class="qr-caption">Scan to Pay Online</div>
               </div>`:""}
      </div>
    </div>

    <div class="card billed-grid">
      <div>
        <div class="section-label">BILLED TO (STUDENT)</div>
        <div class="student-name">${c(e.student_name||"Enrolled Student")}</div>
        ${e.admission_no?`<div class="meta-line mono">Admission No: ${c(e.admission_no)}</div>`:""}
        <div class="meta-line mono">Student ID: ${c(e.student_id)}</div>
      </div>
      <div class="right">
        <div class="section-label">PAYMENT TERMS</div>
        <div class="meta-line">Due Date: <strong>${c(e.due_date||"Immediate")}</strong></div>
        ${e.receipt_no?`<div class="receipt-tag mono">Receipt: ${c(e.receipt_no)}</div>`:""}
      </div>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Item / Fee Head</th>
            <th style="width:100px">SAC Code</th>
            <th style="width:90px">Tax Rate</th>
            <th class="right" style="width:140px">Amount</th>
          </tr>
        </thead>
        <tbody>
          ${x}
        </tbody>
      </table>
    </div>

    <div class="card card-muted calc-box">
      <div class="calc-row muted">
        <span>Subtotal (Taxable Value):</span>
        <span class="mono">${c(g(r.subtotal))}</span>
      </div>
      ${r.discount>0?`<div class="calc-row calc-paid">
               <span>Concession / Scholarship:</span>
               <span class="mono">- ${c(g(r.discount))}</span>
             </div>`:""}
      ${p}
      <div class="calc-divider"></div>
      <div class="calc-row calc-total">
        <span>Total Invoice Value:</span>
        <span class="mono">${c(g(r.total))}</span>
      </div>
      <div class="calc-row calc-paid">
        <span>Paid Amount:</span>
        <span class="mono">${c(g(r.paid))}</span>
      </div>
      <div class="calc-row calc-due">
        <span>Outstanding Balance Due:</span>
        <span class="mono">${c(g(r.balance))}</span>
      </div>
    </div>

    <div class="card footer-grid">
      <div>
        <div class="section-label">AMOUNT CHARGEABLE (IN WORDS)</div>
        <div class="words-value">${c(F(r.total))}</div>
        <div class="meta-line">Tax Payable on Reverse Charge: No · Computer-generated invoice; scan QR to view &amp; pay online.</div>
        <div class="pay-link-note mono">Online Invoice Link: ${c(d)}</div>
      </div>
      <div class="signatory">
        <div class="meta-line">For ${c(s)}</div>
        <div class="sign-line">Authorized Signatory</div>
      </div>
    </div>
  </div>
</body>
</html>`}async function Q(e,n){const i=I(e);let s="";try{s=await L.toDataURL(i,{width:240,margin:1,errorCorrectionLevel:"M",color:{dark:"#0f172a",light:"#ffffff"}})}catch{s=""}const f=Y(e,n,s),a=document.createElement("iframe");a.setAttribute("aria-hidden","true"),a.style.position="fixed",a.style.right="0",a.style.bottom="0",a.style.width="0",a.style.height="0",a.style.border="0",a.style.visibility="hidden",document.body.appendChild(a);const l=a.contentWindow,d=a.contentDocument||l?.document;if(!l||!d)throw a.remove(),new Error("Could not initialize invoice print frame");d.open(),d.write(f),d.close(),await new Promise(r=>{const t=Array.from(d.images||[]).map(x=>x.complete?Promise.resolve():new Promise(p=>{x.onload=()=>p(),x.onerror=()=>p(),setTimeout(p,1500)}));Promise.all(t).then(()=>{setTimeout(()=>{try{l.focus(),l.print()}finally{setTimeout(()=>a.remove(),1200),r()}},120)})})}function J(e){const n=atob(e),i=new Uint8Array(n.length);for(let s=0;s<n.length;s++)i[s]=n.charCodeAt(s);return i}function Z(e){const n=new Uint8Array(e.length);for(let i=0;i<e.length;i++)n[i]=e.charCodeAt(i)&255;return n}function K(e,n,i){const a=e.replace(/^data:image\/jpeg;base64,/,""),l=J(a),d=[],r=[0];let t=0;const x=h=>{d.push(h),t+=h.length},p=h=>x(Z(h));p(`%PDF-1.4
%âãÏÓ
`),r.push(t),p(`1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
`),r.push(t),p(`2 0 obj
<< /Type /Pages /Kids [ 5 0 R ] /Count 1 >>
endobj
`),r.push(t),p(`3 0 obj
<< /Type /XObject /Subtype /Image /Width ${Math.round(n)} /Height ${Math.round(i)} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${l.length} >>
stream
`),x(l),p(`
endstream
endobj
`);const v=n/i;let P=595.28,S=595.28/v;S>841.89&&(S=841.89,P=841.89*v);const T=((595.28-P)/2).toFixed(2),w=(841.89-S).toFixed(2),A=`q
${P.toFixed(2)} 0 0 ${S.toFixed(2)} ${T} ${w} cm
/Im0 Do
Q
`;r.push(t),p(`4 0 obj
<< /Length ${A.length} >>
stream
${A}endstream
endobj
`),r.push(t),p(`5 0 obj
<< /Type /Page /Parent 2 0 R /MediaBox [ 0 0 ${595.28.toFixed(2)} ${841.89.toFixed(2)} ] /Resources << /XObject << /Im0 3 0 R >> >> /Contents 4 0 R >>
endobj
`);const o=t;p(`xref
0 ${r.length}
`),p(`0000000000 65535 f 
`);for(let h=1;h<r.length;h++)p(`${String(r[h]).padStart(10,"0")} 00000 n 
`);return p(`trailer
<< /Size ${r.length} /Root 1 0 R >>
startxref
${o}
%%EOF
`),new Blob(d,{type:"application/pdf"})}function $(e,n,i,s,f,a,l,d){e.beginPath(),e.moveTo(n+a,i),e.lineTo(n+s-a,i),e.quadraticCurveTo(n+s,i,n+s,i+a),e.lineTo(n+s,i+f-a),e.quadraticCurveTo(n+s,i+f,n+s-a,i+f),e.lineTo(n+a,i+f),e.quadraticCurveTo(n,i+f,n,i+f-a),e.lineTo(n,i+a),e.quadraticCurveTo(n,i,n+a,i),e.closePath(),e.fillStyle=l,e.fill(),d&&(e.strokeStyle=d,e.lineWidth=2,e.stroke())}function z(e,n,i){const s=(n||"").split(/\s+/).filter(Boolean);if(s.length===0)return[""];const f=[];let a=s[0];for(let l=1;l<s.length;l++){const d=`${a} ${s[l]}`;e.measureText(d).width<=i?a=d:(f.push(a),a=s[l])}return f.push(a),f}async function at(e,n){const l='-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif',d="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",r=document.createElement("canvas");r.width=1240,r.height=1754;const t=r.getContext("2d");if(!t){await Q(e,n);return}t.fillStyle="#ffffff",t.fillRect(0,0,1240,1754);const x=n.institute_name||H,p=n.gstin||M,v=n.address||q,P=U(p),S=I(e),T=j(e),w=Array.isArray(e.lines)?e.lines:[];let A=null;try{const m=await L.toDataURL(S,{width:280,margin:1,errorCorrectionLevel:"M",color:{dark:"#0f172a",light:"#ffffff"}});A=await new Promise(b=>{const u=new Image;u.onload=()=>b(u),u.onerror=()=>b(null),u.src=m})}catch{A=null}let o=72;const h=268;if($(t,72,o,1096,h,16,"#f8fafc","#cbd5e1"),t.textAlign="left",t.fillStyle="#4f46e5",t.font=`700 17px ${l}`,t.fillText("TAX INVOICE · ORIGINAL FOR RECIPIENT (CGST RULE 46)",100,o+40),t.fillStyle="#0f172a",t.font=`800 28px ${l}`,t.fillText(x,100,o+82),t.fillStyle="#475569",t.font=`500 18px ${l}`,t.fillText(`GSTIN: ${p}  ·  Place of Supply: ${P}`,100,o+120),z(t,v,786).slice(0,2).forEach((m,b)=>{t.fillText(m,100,o+152+b*26)}),t.fillText("SAC: 999293 (Commercial Training & Coaching Services)",100,o+216),t.textAlign="right",t.fillStyle="#64748b",t.font=`700 15px ${l}`,t.fillText("INVOICE NO",1140,o+38),t.fillStyle="#4f46e5",t.font=`800 24px ${d}`,t.fillText(e.invoice_no||"DRAFT",1140,o+68),t.fillStyle="#475569",t.font=`500 17px ${l}`,t.fillText(`FY: ${e.fy||""}  |  Status: ${String(e.status||"").toUpperCase()}`,1140,o+96),A){const u=o+112;$(t,1012,u,128,146,10,"#ffffff","#cbd5e1"),t.drawImage(A,1018,u+6,116,116),t.textAlign="center",t.fillStyle="#475569",t.font=`600 12px ${l}`,t.fillText("Scan to Pay Online",1012+128/2,u+116+22)}o+=h+26;const E=156;$(t,72,o,1096,E,16,"#ffffff","#cbd5e1"),t.textAlign="left",t.fillStyle="#64748b",t.font=`700 15px ${l}`,t.fillText("BILLED TO (STUDENT)",100,o+36),t.fillStyle="#0f172a",t.font=`800 24px ${l}`,t.fillText(e.student_name||"Enrolled Student",100,o+72),t.fillStyle="#475569",t.font=`500 17px ${d}`,e.admission_no?(t.fillText(`Admission No: ${e.admission_no}`,100,o+104),t.fillText(`Student ID: ${e.student_id}`,100,o+132)):t.fillText(`Student ID: ${e.student_id}`,100,o+106),t.textAlign="right",t.fillStyle="#64748b",t.font=`700 15px ${l}`,t.fillText("PAYMENT TERMS",1140,o+36),t.fillStyle="#0f172a",t.font=`700 19px ${l}`,t.fillText(`Due Date: ${e.due_date||"Immediate"}`,1140,o+70),e.receipt_no&&(t.fillStyle="#059669",t.font=`700 17px ${d}`,t.fillText(`Receipt: ${e.receipt_no}`,1140,o+106)),o+=E+26;const O=56,C=54,D=w.length>0?w.slice(0,10):[],R=C+Math.max(1,D.length)*O;$(t,72,o,1096,R,16,"#ffffff","#cbd5e1"),$(t,73,o+1,1094,C,14,"#f1f5f9"),t.strokeStyle="#cbd5e1",t.lineWidth=1.5,t.beginPath(),t.moveTo(72,o+C),t.lineTo(1168,o+C),t.stroke(),t.fillStyle="#475569",t.font=`700 17px ${l}`,t.textAlign="left",t.fillText("Item / Fee Head",98,o+34),t.fillText("SAC Code",692,o+34),t.fillText("Tax Rate",852,o+34),t.textAlign="right",t.fillText("Amount",1142,o+34),D.length===0?(t.textAlign="center",t.fillStyle="#64748b",t.font=`500 18px ${l}`,t.fillText("No itemized lines recorded for this invoice.",72+1096/2,o+C+34)):D.forEach((m,b)=>{const u=o+C+b*O;b>0&&(t.strokeStyle="#e2e8f0",t.lineWidth=1,t.beginPath(),t.moveTo(72,u),t.lineTo(1168,u),t.stroke()),t.textAlign="left",t.fillStyle="#0f172a",t.font=`600 19px ${l}`,t.fillText((m.description||"Fee Item").slice(0,48),98,u+35),t.fillStyle="#64748b",t.font=`500 18px ${d}`,t.fillText(m.sac_code||"999293",692,u+35),t.fillStyle="#0f172a",t.fillText(`${((m.tax_rate_bps||0)/100).toFixed(1)}%`,852,u+35),t.textAlign="right",t.font=`700 19px ${d}`,t.fillText(g(m.amount_minor),1142,u+35)}),o+=R+26;const y=[{label:"Subtotal (Taxable Value):",value:g(T.subtotal),color:"#475569"}];T.discount>0&&y.push({label:"Concession / Scholarship:",value:`- ${g(T.discount)}`,color:"#059669"}),T.isInter?y.push({label:"Integrated GST (IGST 18%):",value:g(T.igst),color:"#475569"}):(y.push({label:"Central GST (CGST 9%):",value:g(T.cgst),color:"#475569"}),y.push({label:"State GST (SGST 9%):",value:g(T.sgst),color:"#475569"})),y.push({label:"Total Invoice Value:",value:g(T.total),color:"#0f172a",bold:!0,dividerBefore:!0}),y.push({label:"Paid Amount:",value:g(T.paid),color:"#059669",bold:!0}),y.push({label:"Outstanding Balance Due:",value:g(T.balance),color:T.balance>0?"#dc2626":"#059669",bold:!0});const W=38+y.length*40;$(t,72,o,1096,W,16,"#f8fafc","#cbd5e1");let N=o+40;for(const m of y)m.dividerBefore&&(t.strokeStyle="#cbd5e1",t.lineWidth=1.5,t.beginPath(),t.moveTo(100,N-22),t.lineTo(1140,N-22),t.stroke(),N+=8),t.fillStyle=m.color,t.font=m.bold?`800 21px ${d}`:`500 18px ${d}`,t.textAlign="left",t.fillText(m.label,100,N),t.textAlign="right",t.fillText(m.value,1140,N),N+=38;o+=W+26;const G=F(T.total);$(t,72,o,1096,178,16,"#ffffff","#cbd5e1"),t.textAlign="left",t.fillStyle="#64748b",t.font=`700 15px ${l}`,t.fillText("AMOUNT CHARGEABLE (IN WORDS)",100,o+36),t.fillStyle="#0f172a",t.font=`700 20px ${l}`,z(t,G,786).slice(0,2).forEach((m,b)=>{t.fillText(m,100,o+68+b*26)}),t.fillStyle="#64748b",t.font=`500 15px ${l}`,t.fillText("Tax Payable on Reverse Charge: No · Computer-generated invoice; scan QR to pay online.",100,o+126),t.font=`500 13px ${d}`,t.fillText(`Pay Online: ${S.slice(0,78)}`,100,o+152),t.textAlign="right",t.fillStyle="#64748b",t.font=`500 16px ${l}`,t.fillText(`For ${x}`,1140,o+60),t.strokeStyle="#94a3b8",t.lineWidth=1.5,t.beginPath(),t.moveTo(928,o+120),t.lineTo(1140,o+120),t.stroke(),t.fillStyle="#0f172a",t.font=`700 17px ${l}`,t.fillText("Authorized Signatory",1140,o+146);const B=r.toDataURL("image/jpeg",.94),X=K(B,1240,1754),k=URL.createObjectURL(X),_=document.createElement("a"),V=(e.invoice_no||e.id||"invoice").replace(/[^a-zA-Z0-9_-]+/g,"_");_.href=k,_.download=`Tax_Invoice_${V}.pdf`,document.body.appendChild(_),_.click(),_.remove(),setTimeout(()=>URL.revokeObjectURL(k),2500)}export{at as d,I as g,Q as p};
