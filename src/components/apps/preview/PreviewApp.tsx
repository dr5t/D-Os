"use client";

import React, { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import {
  Sidebar,
  ZoomIn,
  ZoomOut,
  Printer,
  ChevronDown,
  Search,
  PenTool,
  Share,
} from "lucide-react";

// Setup worker for PDF.js (loading from unpkg avoids webpack issues in Next.js)
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

export const PreviewApp: React.FC = () => {
  const [numPages, setNumPages] = useState<number>(0);
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [scale, setScale] = useState<number>(1.2);
  const [showSidebar, setShowSidebar] = useState<boolean>(true);

  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages);
  }

  const handleZoomIn = () => setScale((s) => Math.min(s + 0.2, 3));
  const handleZoomOut = () => setScale((s) => Math.max(s - 0.2, 0.5));

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = "Resume_Shaurya_Tiwari.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrint = () => {
    window.open("/resume.pdf", "_blank")?.print();
  };

  return (
    <div className="w-full h-full flex flex-col bg-[#ececec] dark:bg-[#2c2c2c] overflow-hidden text-black dark:text-white rounded-b-xl relative">
      {/* Native macOS Preview Toolbar */}
      <div className="h-14 bg-gradient-to-b from-[#f6f6f6] to-[#e6e6e6] dark:from-[#3c3c3c] dark:to-[#2d2d2d] border-b border-neutral-300 dark:border-black/50 flex items-center justify-between px-4 shrink-0 shadow-sm relative z-10 pt-4">
        
        {/* Left: Sidebar Toggle & Zoom */}
        <div className="flex items-center space-x-4 pl-16"> {/* pl-16 to avoid traffic lights */}
          <button
            onClick={() => setShowSidebar(!showSidebar)}
            className={`p-1.5 rounded-md flex items-center justify-center transition-colors ${showSidebar ? 'bg-neutral-300 dark:bg-neutral-600 shadow-inner' : 'hover:bg-black/5 dark:hover:bg-white/10'}`}
            title="Toggle Sidebar"
          >
            <Sidebar size={18} className="text-neutral-700 dark:text-neutral-300" />
            <ChevronDown size={12} className="ml-0.5 text-neutral-500" />
          </button>
          
          <div className="flex items-center space-x-1 border border-neutral-300 dark:border-black/50 rounded-md bg-white/50 dark:bg-black/20 p-0.5">
            <button 
              onClick={handleZoomOut}
              className="p-1.5 hover:bg-black/5 dark:hover:bg-white/10 rounded active:bg-black/10 transition-colors"
              title="Zoom Out"
            >
              <ZoomOut size={16} className="text-neutral-700 dark:text-neutral-300" />
            </button>
            <button 
              onClick={handleZoomIn}
              className="p-1.5 hover:bg-black/5 dark:hover:bg-white/10 rounded active:bg-black/10 transition-colors"
              title="Zoom In"
            >
              <ZoomIn size={16} className="text-neutral-700 dark:text-neutral-300" />
            </button>
          </div>
        </div>

        {/* Center: Title */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 translate-y-[-10%] flex flex-col items-center pointer-events-none">
          <span className="font-semibold text-sm tracking-tight text-neutral-800 dark:text-neutral-200">Resume.pdf</span>
          {numPages > 0 && (
            <span className="text-[10px] text-neutral-500 font-medium">Page {pageNumber} of {numPages}</span>
          )}
        </div>

        {/* Right: Actions */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1 border border-neutral-300 dark:border-black/50 rounded-md bg-white/50 dark:bg-black/20 p-0.5 px-2">
             <Search size={14} className="text-neutral-500 mr-2" />
             <input 
               type="text" 
               placeholder="Search" 
               className="bg-transparent border-none outline-none text-xs w-24 placeholder:text-neutral-500 text-neutral-800 dark:text-neutral-200"
             />
          </div>
          
          <button 
            onClick={handlePrint}
            className="p-1.5 hover:bg-black/5 dark:hover:bg-white/10 rounded-md transition-colors"
            title="Print"
          >
            <Printer size={18} className="text-neutral-700 dark:text-neutral-300" />
          </button>
          
          <button 
            className="p-1.5 hover:bg-black/5 dark:hover:bg-white/10 rounded-md transition-colors"
            title="Markup"
          >
            <PenTool size={18} className="text-neutral-700 dark:text-neutral-300" />
          </button>

          <button 
            onClick={handleDownload}
            className="p-1.5 hover:bg-black/5 dark:hover:bg-white/10 rounded-md transition-colors"
            title="Share / Download"
          >
            <Share size={18} className="text-neutral-700 dark:text-neutral-300" />
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar / Thumbnails */}
        {showSidebar && (
          <div className="w-48 bg-[#ececec] dark:bg-[#323232] border-r border-neutral-300 dark:border-black/50 flex-shrink-0 overflow-y-auto overflow-x-hidden p-4 flex flex-col items-center gap-6">
             <Document
              file="/resume.pdf"
              onLoadSuccess={onDocumentLoadSuccess}
              loading={<div className="text-xs text-neutral-500 mt-10">Loading Thumbnails...</div>}
              className="flex flex-col items-center gap-6"
            >
              {Array.from(new Array(numPages), (el, index) => (
                <div 
                  key={`thumb_${index + 1}`}
                  onClick={() => setPageNumber(index + 1)}
                  className={`cursor-pointer transition-all ${pageNumber === index + 1 ? 'ring-4 ring-blue-500 ring-offset-2 ring-offset-[#ececec] dark:ring-offset-[#323232] rounded-sm' : 'opacity-70 hover:opacity-100'}`}
                >
                  <Page
                    pageNumber={index + 1}
                    width={120} // thumbnail size
                    renderTextLayer={false}
                    renderAnnotationLayer={false}
                    className="shadow-md"
                  />
                  <div className="text-center text-xs mt-2 font-medium text-neutral-600 dark:text-neutral-400">
                    {index + 1}
                  </div>
                </div>
              ))}
            </Document>
          </div>
        )}

        {/* PDF Viewer */}
        <div className="flex-1 overflow-auto bg-[#d8d8d8] dark:bg-[#1e1e1e] flex justify-center p-8 relative">
          <Document
            file="/resume.pdf"
            onLoadSuccess={onDocumentLoadSuccess}
            loading={
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="w-6 h-6 border-2 border-neutral-400 border-t-neutral-800 rounded-full animate-spin mb-2"></div>
                <span className="text-sm font-medium text-neutral-500">Loading Document...</span>
              </div>
            }
          >
             <div className="shadow-2xl">
              <Page 
                pageNumber={pageNumber} 
                scale={scale} 
                className="bg-white"
                renderTextLayer={true}
                renderAnnotationLayer={true}
              />
            </div>
          </Document>
        </div>
      </div>
    </div>
  );
};
