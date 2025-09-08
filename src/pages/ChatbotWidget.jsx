import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

export default function ChatbotWidget({ open, setOpen }) {
  const url =
  "https://cdn.botpress.cloud/webchat/v3.3/shareable.html?configUrl=https://files.bpcontent.cloud/2025/09/06/05/20250906051358-DBSMA0O5.json"
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-24 right-6 z-50 w-[360px] max-w-[90vw] h-[560px]"
        >
          <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border bg-white">
            {/* Close button */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-2 right-2 z-10 rounded-full border bg-white/90 p-1"
            >
              <X className="w-4 h-4 text-gray-600" />
            </button>
            {/* Botpress iframe */}
            <iframe
              title="Botpress Chat"
              src={url}
              className="w-full h-full"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
