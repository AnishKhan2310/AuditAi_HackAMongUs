import SidebarAnalytics from "../components/Sidebar"
import { useState } from "react"

export default function Analytics(){

const [tab,setTab] = useState("overview")
const [analysisData, setAnalysisData] = useState({
  negative: [],
  positive: [],
  neutral: [],
});

const handleFileUpload = async () => {
  // ... your existing upload code ...

  const response = await fetch("http://127.0.0.1:5000/upload", {
    method: "POST",
    body: formData,
  });

  const data = await response.json();
  console.log(data);

  if (data.status === "success") {
    // This is where you catch the 'analysis' dictionary sent from Flask
    setAnalysisData(data.analysis);
  } else {
    console.error("Error from server:", data.error);
  }
};

const stats = {
 total:42,
 risk:11,
 safe:24,
 neutral:7,
 score:73
}

return(

<div className="flex h-screen overflow-hidden">

{/* SIDEBAR */}

<SidebarAnalytics/>

{/* PAGE */}

<div className="flex-1 ml-[2px] overflow-y-auto p-10 bg-[radial-gradient(#d1d5db_1px,transparent_1px)] [background-size:16px_16px]">

{/* LEFT ALIGNED CONTENT */}
<div className="max-w-6xl">

{/* HEADER */}

<div className="flex justify-between items-start mb-8">

<div>
<p className="text-sm text-gray-400">
Documents · SaaS Subscription Agreement v2.4
</p>

<h1 className="text-3xl font-bold mt-1">
Analytics
</h1>

<p className="text-sm text-gray-400">
Analysed on March 10, 2026 · 14:32
</p>
</div>

<div className="bg-white border rounded-xl p-4 flex items-center gap-3 shadow-sm">

<div className="bg-red-100 p-2 rounded">
📄
</div>

<div>
<p className="font-semibold text-sm">
SaaS Subscription Agreement v2.4
</p>

<p className="text-xs text-gray-400">
24 pages · 8420 words
</p>
</div>

</div>

</div>

{/* STATS */}

<div className="grid grid-cols-4 gap-4 mb-6">

<Stat label="TOTAL CLAUSES" value={stats.total} sub="identified by AI"/>

<Stat label="RISK CLAUSES" value={stats.risk} color="text-red-500" sub="need attention"/>

<Stat label="SAFE CLAUSES" value={stats.safe} color="text-green-500" sub="no action needed"/>

<Stat label="NEUTRAL CLAUSES" value={stats.neutral} sub="review optional"/>

</div>

{/* TABS */}

<div className="flex gap-3 mb-6">

<Tab name="overview" label="Overview" tab={tab} setTab={setTab}/>
<Tab name="risk" label="Risk Clauses (11)" tab={tab} setTab={setTab}/>
<Tab name="all" label="All Clauses (42)" tab={tab} setTab={setTab}/>

</div>

{/* OVERVIEW */}

{tab==="overview" && (

<div className="grid grid-cols-3 gap-6">

{/* RISK SCORE */}

<div className="bg-white p-6 rounded-2xl shadow-sm">

<p className="text-xs text-gray-400 mb-4">
RISK SCORE
</p>

<div className="flex justify-center">

<div className="relative w-40 h-40">

<svg className="rotate-[-90deg]" width="160" height="160">

<circle
cx="80"
cy="80"
r="65"
stroke="#e5e7eb"
strokeWidth="12"
fill="none"
/>

<circle
cx="80"
cy="80"
r="65"
stroke="#ef4444"
strokeWidth="12"
fill="none"
strokeDasharray="408"
strokeDashoffset={408-(408*stats.score)/100}
strokeLinecap="round"
/>

</svg>

<div className="absolute inset-0 flex flex-col items-center justify-center">

<p className="text-4xl font-bold">
{stats.score}
</p>

<p className="text-gray-400 text-sm">
/100
</p>

</div>

</div>

</div>

<p className="text-center text-red-500 font-semibold mt-4">
High Risk
</p>

<div className="mt-6 space-y-2 text-sm">

<Legend color="bg-red-500" label="Critical" value="2"/>
<Legend color="bg-orange-500" label="High" value="3"/>
<Legend color="bg-yellow-400" label="Medium" value="4"/>
<Legend color="bg-blue-400" label="Low" value="2"/>

</div>

</div>

{/* CLAUSE BREAKDOWN */}

<div className="bg-white p-6 rounded-2xl shadow-sm">

<p className="text-xs text-gray-400 mb-4">
CLAUSE BREAKDOWN
</p>

<Bar label="Risk clauses" value={26} color="bg-red-500"/>
<Bar label="Safe clauses" value={57} color="bg-green-500"/>
<Bar label="Neutral clauses" value={17} color="bg-gray-300"/>

<div className="flex mt-6 h-2 rounded-full overflow-hidden">
<div className="bg-red-500 w-[26%]"/>
<div className="bg-green-500 w-[57%]"/>
<div className="bg-gray-300 w-[17%]"/>
</div>

</div>

{/* CATEGORY */}

<div className="bg-white p-6 rounded-2xl shadow-sm">

<p className="text-xs text-gray-400 mb-4">
BY CATEGORY
</p>

<div className="grid grid-cols-2 gap-4">

<Category name="General" count={8} text="All clear" color="green"/>
<Category name="Commercial" count={7} text="2 risk · 7 total" color="red"/>
<Category name="Technical" count={5} text="1 risk · 5 total" color="red"/>
<Category name="Privacy" count={7} text="2 risk · 7 total" color="red"/>
<Category name="IP" count={5} text="1 risk · 5 total" color="red"/>
<Category name="Legal" count={10} text="5 risk · 10 total" color="red"/>

</div>

</div>

</div>

)}

</div>

</div>

</div>

)

}

/* COMPONENTS */

function Stat({label,value,sub,color}){

return(

<div className="bg-white rounded-2xl p-6 shadow-sm">

<p className="text-xs text-gray-400">{label}</p>

<p className={`text-3xl font-bold mt-1 ${color||""}`}>
{value}
</p>

<p className="text-sm text-gray-400 mt-1">{sub}</p>

</div>

)

}

function Tab({name,label,tab,setTab}){

return(

<button
onClick={()=>setTab(name)}
className={`px-5 py-2 rounded-xl text-sm font-medium ${
tab===name
? "bg-black text-white"
: "bg-gray-200 text-gray-700"
}`}
>
{label}
</button>

)

}

function Bar({label,value,color}){

return(

<div className="mb-4">

<div className="flex justify-between text-sm mb-1">
<span>{label}</span>
<span>{value}%</span>
</div>

<div className="w-full bg-gray-200 rounded-full h-2">
<div className={`${color} h-2 rounded-full`} style={{width:`${value}%`}}/>
</div>

</div>

)

}

function Category({name,count,text,color}){

return(

<div className="border rounded-xl p-4">

<div className="flex justify-between items-center">

<p className="font-semibold">{name}</p>

<div className={`w-2 h-2 rounded-full ${color==="red"?"bg-red-500":"bg-green-500"}`}/>

</div>

<p className="text-2xl font-bold mt-2">{count}</p>

<p className={`text-sm mt-1 ${color==="red"?"text-red-500":"text-green-500"}`}>
{text}
</p>

</div>

)

}

function Legend({color,label,value}){

return(

<div className="flex justify-between items-center">

<div className="flex items-center gap-2">
<div className={`w-2 h-2 rounded-full ${color}`}></div>
<p className="text-gray-600">{label}</p>
</div>

<p className="font-semibold">{value}</p>

</div>

)

}