import{c as n}from"./index-BOqjaz_m.js";import{r as t}from"./vendor-react-C4rQJ_kc.js";import{c as o}from"./storeUtils-DGbIu2jC.js";/**
 * @license lucide-react v1.55.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s={name:"ellipsis",size:24,node:[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}]],aliases:["more-horizontal"]};s.node;const g=n(s);/**
 * @license lucide-react v1.55.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r={name:"file-code",size:24,node:[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 12.5 8 15l2 2.5",key:"1tg20x"}],["path",{d:"m14 12.5 2 2.5-2 2.5",key:"yinavb"}]]};r.node;const k=n(r),a=o({launcherOpen:!1,searchOpen:!1}),l=()=>a.set(e=>({...e,launcherOpen:!0,searchOpen:!1})),h=()=>a.set(e=>({...e,launcherOpen:!1})),p=()=>a.set(e=>({...e,launcherOpen:!e.launcherOpen,searchOpen:e.launcherOpen?e.searchOpen:!1})),i=e=>a.set(c=>({...c,launcherOpen:e,searchOpen:e?!1:c.searchOpen})),O=()=>a.set(e=>({...e,searchOpen:!0,launcherOpen:!1})),u=()=>a.set(e=>({...e,searchOpen:!1})),f=()=>a.set(e=>({...e,searchOpen:!e.searchOpen,launcherOpen:e.searchOpen?e.launcherOpen:!1})),y=e=>a.set(c=>({...c,searchOpen:e,launcherOpen:e?!1:c.launcherOpen}));function x(){return{...t.useSyncExternalStore(a.subscribe,a.getSnapshot,a.getSnapshot),openLauncher:l,closeLauncher:h,toggleLauncher:p,setLauncherOpen:i,openSearch:O,closeSearch:u,toggleSearch:f,setSearchOpen:y}}export{g as E,k as F,x as u};
