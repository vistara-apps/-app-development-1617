import React from 'react'
import { X } from 'lucide-react'
import Button from './Button'

export function Dialog({ open, onOpenChange, children }) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-surface rounded-lg shadow-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        {children}
      </div>
    </div>
  )
}

export function DialogContent({ children, className = '' }) {
  return (
    <div className={`p-6 ${className}`}>
      {children}
    </div>
  )
}

export function DialogHeader({ children }) {
  return (
    <div className="flex items-center justify-between mb-4">
      {children}
    </div>
  )
}

export function DialogTitle({ children }) {
  return (
    <h2 className="text-lg font-semibold">
      {children}
    </h2>
  )
}

export function DialogClose({ onClose }) {
  return (
    <Button variant="ghost" size="icon" onClick={onClose}>
      <X className="w-4 h-4" />
    </Button>
  )
}