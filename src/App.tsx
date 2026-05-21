/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { Download, QrCode, Type, Palette, Share2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [text, setText] = useState('https://google.com');
  const [fgColor, setFgColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [size, setSize] = useState(256);
  const qrRef = useRef<HTMLDivElement>(null);

  const downloadQRCode = () => {
    const canvas = qrRef.current?.querySelector('canvas');
    if (canvas) {
      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `qr-code-${Date.now()}.png`;
      link.href = url;
      link.click();
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-slate-200">
      <div className="max-w-4xl mx-auto px-6 py-12 md:py-20">
        {/* Header */}
        <header className="mb-12 text-center">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center justify-center p-3 bg-white rounded-2xl shadow-sm mb-6"
          >
            <QrCode className="w-8 h-8 text-indigo-600" />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
          >
            QR Code Generator
          </motion.h1>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            Create high-quality QR codes for URLs, text, or contacts instantly. Customize colors and download for high-resolution printing.
          </p>
        </header>

        <main className="grid md:grid-cols-2 gap-8 items-start">
          {/* Controls */}
          <motion.section 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6 bg-white p-8 rounded-3xl shadow-sm border border-slate-100"
          >
            {/* Input Field */}
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <Type className="w-4 h-4" /> Content (URL or Text)
              </label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Enter URL or text here..."
                className="w-full h-32 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all resize-none text-slate-800"
              />
            </div>

            {/* Customization */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
                  <Palette className="w-4 h-4" /> Foreground
                </label>
                <div className="flex items-center gap-3 p-2 bg-slate-50 border border-slate-200 rounded-xl">
                  <input
                    type="color"
                    value={fgColor}
                    onChange={(e) => setFgColor(e.target.value)}
                    className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-none"
                  />
                  <span className="text-xs font-mono uppercase text-slate-500">{fgColor}</span>
                </div>
              </div>
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
                  <div className="w-4 h-4 rounded border border-slate-400" /> Background
                </label>
                <div className="flex items-center gap-3 p-2 bg-slate-50 border border-slate-200 rounded-xl">
                  <input
                    type="color"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-none"
                  />
                  <span className="text-xs font-mono uppercase text-slate-500">{bgColor}</span>
                </div>
              </div>
            </div>

            {/* Size Slider */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-slate-700">Resolution</label>
                <span className="text-xs text-slate-400 font-mono">{size}x{size}px</span>
              </div>
              <input
                type="range"
                min="128"
                max="512"
                step="8"
                value={size}
                onChange={(e) => setSize(Number(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>
          </motion.section>

          {/* Preview */}
          <motion.section 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col items-center justify-center space-y-8 sticky top-8"
          >
            <div 
              ref={qrRef}
              className="p-10 bg-white rounded-[40px] shadow-xl shadow-indigo-100/50 border border-slate-100 relative group"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={text + fgColor + bgColor + size}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <QRCodeCanvas
                    value={text || ' '}
                    size={size > 256 ? 256 : size} // Keep preview size manageable
                    fgColor={fgColor}
                    bgColor={bgColor}
                    level="H"
                    includeMargin={false}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex gap-4 w-full max-w-[336px]">
              <button
                onClick={downloadQRCode}
                disabled={!text}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-found text-white font-semibold rounded-2xl transition-all shadow-lg shadow-indigo-200 active:scale-95"
              >
                <Download className="w-5 h-5" /> Download
              </button>
              <button
                className="px-6 py-4 bg-white hover:bg-slate-50 text-slate-700 font-semibold rounded-2xl border border-slate-200 transition-all flex items-center justify-center active:scale-95"
                onClick={() => {
                   if (navigator.share) {
                     navigator.share({
                       title: 'QR Code',
                       text: 'Check out this QR Code',
                       url: window.location.href,
                     });
                   }
                }}
              >
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </motion.section>
        </main>

        <footer className="mt-20 pt-8 border-t border-slate-200 text-center text-slate-400 text-sm">
          Built with precision and hosted instantly.
        </footer>
      </div>
    </div>
  );
}
