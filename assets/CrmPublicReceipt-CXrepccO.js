import{j as o}from"./motion-C8cfezyo.js";import{k as S,j,a as i}from"./vendor-lwZ2sX9K.js";import{s as C}from"./client-DGBQ29ag.js";import{s as E}from"./CircleNotch.es-DEwB0t2g.js";import"./index-DBAR7psH.js";import{R}from"./ReceiptView-BT0V3lDy.js";import"./supabase-B40t2w89.js";import"./ChatCircle.es-DCTX-Ja7.js";import"./EnvelopeSimple.es-BtDOlwDX.js";import"./Printer.es-CsZFUlZc.js";import"./dates-DskWjTL_.js";function v(r){return!1}function A(){const{shortCode:r,receiptId:m}=S(),[s]=j(),p=s.get("token"),[e,u]=i.useState(null),[y,d]=i.useState([]),[h,l]=i.useState(!0),[a,f]=i.useState(null);i.useEffect(()=>{r||m&&p||s.get("test")==="digital"?_():l(!1)},[r,m,p,s]);const _=async()=>{try{if(s.get("test")==="digital"){u({created_at:new Date().toISOString(),receipt_number:"BY-TEST-999",customer_name:"Developer Test",total_amount:20,status:"paid",payment_method:"card",payment_provider:"stripe"}),d([{item_name:"Beyoula Procreate Digital Lash Brushes & Stamps",name:"Beyoula Procreate Digital Lash Brushes & Stamps",quantity:1,qty:1,total_price:20,amount:20,item_type:"digital"}]),f({name:"London, United Kingdom",currency:"GBP"}),l(!1);return}const t=r?{shortCode:r}:{receiptId:m,publicToken:p},{data:n,error:c}=await C.functions.invoke("fetch-public-receipt",{body:t});if(c)throw c;if(!n?.receipt)throw new Error("Receipt not found");u(n.receipt),d(n.items||[]),f(n.location)}catch(t){console.error("Error loading receipt:",t)}finally{l(!1)}},b=()=>{if(!e)return;const t=window.location.href,n=`*Beyoula Receipt: ${e.receipt_number}*

View and download your official receipt here:
${t}

Thank you for choosing Beyoula!`;window.open(`https://wa.me/?text=${encodeURIComponent(n)}`,"_blank")},g=()=>{if(!e)return;const t=window.location.href,n=`Your Receipt from Beyoula - ${e.receipt_number}`,c=`Hi,

Thank you for your visit. You can view and download your official receipt here:

${t}

We look forward to seeing you again!

Best,
Beyoula Team`;window.open(`mailto:?subject=${encodeURIComponent(n)}&body=${encodeURIComponent(c)}`,"_blank")};if(h)return o.jsxs("div",{className:"min-h-screen flex flex-col items-center justify-center bg-[#F4ECEC] p-6",children:[o.jsx(E,{className:"w-10 h-10 animate-spin text-[#C40474] mb-4"}),o.jsx("p",{className:"text-foreground/60 font-serif italic",children:"Loading Luxury Receipt..."})]});if(!e)return o.jsx("div",{className:"min-h-screen flex flex-col items-center justify-center bg-[#F4ECEC] p-6 text-center text-zinc-900 font-serif italic",children:"Receipt not found or inaccessible."});const w=a?.currency==="GBP"?"£":a?.currency==="USD"?"$":"₵",x=a?.name?.toLowerCase().includes("london")?"London, United Kingdom":a?.name?.toLowerCase().includes("osu")||a?.name?.toLowerCase().includes("ghana")?"Accra, Ghana":a?.name||"Accra, Ghana";return o.jsxs("div",{className:"min-h-screen bg-[#F4ECEC] py-8 md:py-12 px-4 md:px-6",children:[o.jsx(R,{receipt:{receipt_number:e.receipt_number,created_at:e.created_at||e.date,customer_name:e.customer_name||e.client_name,payment_method:e.payment_method||e.payment_provider||"cash",total_amount:Number(e.total_amount??0),applied_deposit:Number(e.applied_deposit||0),discount_amount:Number(e.discount_amount||0)},items:y.map(t=>({item_name:t.item_name||t.name,total_price:Number(t.total_price??t.amount??0),quantity:Number(t.quantity??t.qty??1),item_type:t.item_type||t.type||"service"})),currencySymbol:w,locationSubtitle:x,onShareWhatsApp:b,onShareEmail:g,onPrint:()=>window.print()}),e.status==="paid"&&v(),o.jsx("style",{dangerouslySetInnerHTML:{__html:`@media print { 
            body { background: white !important; margin: 0 !important; padding: 0 !important; } 
            .no-print, .print\\:hidden { display: none !important; }
            #printable-receipt { 
              position: static !important; 
              width: 100% !important; 
              margin: 0 !important; 
              padding: 0 !important; 
              overflow: visible !important;
            }
          }`}})]})}export{A as default};
