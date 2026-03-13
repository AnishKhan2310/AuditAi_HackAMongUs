import { useState, useRef } from "react"
import { Upload } from "lucide-react"
import Sidebar from "../components/Sidebar"
import api from "../api/axios"

export default function Dashboard() {

  const [mode,setMode] = useState("pdf")
  const [file,setFile] = useState(null)
  const [text,setText] = useState("")
  const [loading,setLoading] = useState(false)

  const fileInputRef = useRef(null)

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file first!");
      return;
    }

    const formData = new FormData();
    formData.append("pdf_file", file);

    try {
      const response = await fetch("http://127.0.0.1:5000/upload", {
        method: "POST",
        body: formData,
        // Do NOT set Content-Type header here
      });

      const data = await response.json();
      alert(data.message || data.error);
    } catch (error) {
      console.error("Error uploading file:", error);
    }
  };

  return (

    <div className="flex min-h-screen bg-[radial-gradient(#d4d4d8_1px,transparent_1px)] [background-size:16px_16px]">

      <Sidebar/>

      <div className="flex-1 flex items-center justify-center p-10">

        <div className="bg-white w-[480px] rounded-2xl shadow-lg p-8">

          <h1 className="text-xl font-semibold mb-1">
            Upload document
          </h1>

          <p className="text-gray-500 text-sm mb-6">
            PDF file or paste text directly
          </p>

          {/* Toggle */}
          <div className="flex bg-gray-100 rounded-full p-1 mb-6">

            <button
              onClick={()=>setMode("pdf")}
              className={`flex-1 py-2 rounded-full text-sm font-medium transition ${
                mode==="pdf"
                ? "bg-black text-white"
                : "text-gray-600"
              }`}
            >
              Upload PDF
            </button>

            <button
              onClick={()=>setMode("text")}
              className={`flex-1 py-2 rounded-full text-sm font-medium transition ${
                mode==="text"
                ? "bg-black text-white"
                : "text-gray-600"
              }`}
            >
              Paste text
            </button>

          </div>

          {/* Hidden File Input */}
          <input
            type="file"
            accept="application/pdf"
            ref={fileInputRef}
            onChange={(e)=>setFile(e.target.files[0])}
            className="hidden"
          />

          {/* Upload Box */}
          <div
            onClick={()=> mode==="pdf" && fileInputRef.current.click()}
            className="border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center text-center gap-4 cursor-pointer hover:bg-gray-50"
          >

            {/* Upload Icon */}
            {mode === "pdf" && (
              <div className="bg-gray-100 p-3 rounded-lg">
                <Upload size={24} className="text-gray-700"/>
              </div>
            )}

            {mode === "pdf" && (
              <>
                <p className="font-medium">
                  {file ? file.name : "Drop your PDF here"}
                </p>

                <p className="text-sm text-gray-500">
                  or click to browse your files
                </p>

                <p className="text-xs text-gray-400">
                  PDF only · max 10 MB
                </p>
              </>
            )}

            {mode === "text" && (
              <textarea
                placeholder="Paste your text here..."
                value={text}
                onChange={(e)=>setText(e.target.value)}
                className="w-full border rounded-lg p-3 h-32 text-sm"
              />
            )}

          </div>

          {/* Submit Button */}
          <div className="flex justify-center mt-6">

            <button
              onClick={handleUpload}
              className="bg-gray-900 text-white px-8 py-2 rounded-lg hover:bg-black transition"
            >
              {loading ? "Uploading..." : "Continue"}
            </button>

          </div>

        </div>

      </div>

    </div>
  )
}