'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { X, Undo2, Redo2, MoreHorizontal, Search, Settings, FileText, Type, PenLine, Image as ImageIcon, Copy, Trash2, Scissors, Lock, GripHorizontal, AlignLeft, AlignCenter, AlignRight, ChevronDown, ChevronLeft } from 'lucide-react'

// Dummy images for the right sidebar explorer
const sidebarImages = [
  '1500622944204-b135684e99fd',
  '1534528741775-53994a69daeb',
  '1438761681033-6461ffad8d80',
  '1550751827-4bd374c3f58b',
  '1483985988355-763728e1935b',
  '1494790108377-be9c29b29330',
  '1524250502761-1ac6f2e30d43',
  '1517841905240-472988babdf9',
  '1492288991661-058aa541ff43',
  '1514888286974-6c03e2ca1dba'
]

export default function CollagePage() {
  const [activeTab, setActiveTab] = useState('More Ideas')
  const [searchQuery, setSearchQuery] = useState('')
  const [step, setStep] = useState<'edit' | 'publish'>('edit')
  const [remixing, setRemixing] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [isPublishing, setIsPublishing] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [showMoreMenu, setShowMoreMenu] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [lastPublishedImage, setLastPublishedImage] = useState<string | null>(null)
  const router = useRouter()
  const searchParams = useSearchParams()
  const from = searchParams.get('from')
  const backHref = from === 'profile' ? '/profile' : '/'


  // Cutouts array maintaining items on the canvas
  const [cutouts, setCutouts] = useState<any[]>([])

  // Drag state
  const [draggingId, setDraggingId] = useState<number | null>(null)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })

  const handleAddCutout = (imageObj: string) => {
    setIsSaving(true)
    setTimeout(() => setIsSaving(false), 1000)
    setCutouts([
      ...cutouts.map(c => ({ ...c, selected: false })), // deselect others
      {
        id: Date.now(),
        image: imageObj,
        x: 120 + (cutouts.length * 20),
        y: 120 + (cutouts.length * 20),
        width: 250,
        height: 350,
        selected: true
      }
    ])
  }

  const handleAddText = () => {
    setCutouts([
      ...cutouts.map(c => ({ ...c, selected: false })),
      {
        id: Date.now(),
        type: 'text',
        text: 'Type something...',
        font: 'Slant',
        fontSize: 32,
        alignment: 'center',
        color: '#000000',
        highlight: false,
        x: 120 + (cutouts.length * 20),
        y: 120 + (cutouts.length * 20),
        width: 350,
        height: 60,
        selected: true
      }
    ])
  }

  const updateSelectedCutout = (updates: any) => {
    setCutouts(cutouts.map(c => c.selected ? { ...c, ...updates } : c))
  }

  const selectCutout = (id: number) => {
    setCutouts(cutouts.map(c => ({ ...c, selected: c.id === id })))
  }

  const deleteSelected = () => {
    setCutouts(cutouts.filter(c => !c.selected))
  }

  const duplicateSelected = () => {
    const selected = cutouts.find(c => c.selected)
    if (selected) {
      setCutouts([
        ...cutouts.map(c => ({ ...c, selected: false })),
        { ...selected, id: Date.now(), x: selected.x + 30, y: selected.y + 30, selected: true }
      ])
    }
  }

  const handleMouseDown = (e: React.MouseEvent, id: number) => {
    e.stopPropagation()
    selectCutout(id)
    setDraggingId(id)

    const target = cutouts.find(c => c.id === id)
    if (target) {
      setDragOffset({
        x: e.clientX - target.x,
        y: e.clientY - target.y
      })
    }
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (draggingId) {
      setCutouts(cutouts.map(c => {
        if (c.id === draggingId) {
          return {
            ...c,
            x: e.clientX - dragOffset.x,
            y: e.clientY - dragOffset.y
          }
        }
        return c
      }))
    }
  }

  const handleMouseUp = () => {
    setDraggingId(null)
  }

  const handlePublish = () => {
    setIsPublishing(true)

    // Find the first image cutout to represent the collage
    const mainImage = cutouts.find(c => c.image)?.image || '1558618666-fcd25c85cd64'
    const uniqueId = `collage-${Date.now()}`

    // Store in localStorage
    const savedCollages = JSON.parse(localStorage.getItem('saved_collages') || '[]')
    savedCollages.push({ id: uniqueId, image: mainImage, timestamp: Date.now() })
    localStorage.setItem('saved_collages', JSON.stringify(savedCollages))
    localStorage.setItem('last_published_collage_id', uniqueId)

    setTimeout(() => {
      setIsPublishing(false)
      setLastPublishedImage(mainImage)
      setToastMessage('Your collage has been published!')
      setStep('edit') // Redirect back to edit step
      setShowToast(true)
      setCutouts([]) // Clear canvas after publish

      // Auto-hide toast after 2 seconds
      setTimeout(() => setShowToast(false), 2000)
    }, 1500)
  }

  const handleDeleteDraft = () => {
    setCutouts([])
    setShowDeleteModal(false)
    setShowMoreMenu(false)
    setToastMessage('Your draft was deleted!')
    setShowToast(true)
    setTimeout(() => setShowToast(false), 2000)
  }

  return (
    <div className="w-[calc(100%+2rem)] -ml-4 -mt-16 bg-white text-[#111] font-sans">
      {step === 'publish' ? (
        <div className="min-h-screen flex flex-col items-center pb-20 overflow-y-auto w-full">
           <div className="w-full max-w-[1240px] h-[80px] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-6">
              <button onClick={() => setStep('edit')} className="w-[30px] h-[30px] rounded-2xl hover:bg-gray-100 flex items-center justify-center transition-colors -ml-3">
                <ChevronLeft size={30} strokeWidth={2.5} className="mr-0.5 text-black" />
              </button>
              <h1 className="text-[18x] font-bold tracking-tight">Publish to your board</h1>
            </div>
            <button
              disabled={isPublishing}
              onClick={handlePublish}
              className={`px-6 py-3.5 bg-[#e60023] text-white rounded-2xl font-bold text-[14px] transition-colors shadow-sm ${isPublishing ? 'opacity-70 cursor-not-allowed' : 'hover:bg-[#ad081b]'}`}
            >
              {isPublishing ? 'Publishing...' : 'Publish'}
            </button>
          </div>

          <div className="w-full max-w-[1000px] mt-12 flex gap-[60px] px-8">
            <div className="w-[360px] flex-shrink-0 flex justify-end">
              <div className="w-[320px] h-[480px] bg-[#f8f8f8] rounded-[32px] overflow-hidden flex items-center justify-center relative border border-gray-100 shadow-sm">
                <div className="relative scale-[0.53] origin-center shrink-0" style={{ width: '600px', height: '850px' }}>
                  {cutouts.map(cutout => (
                    <div key={cutout.id} className="absolute" style={{ left: cutout.x, top: cutout.y, width: cutout.width, height: cutout.height }}>
                      {cutout.type === 'text' ? (
                        <div className="w-full h-full flex items-center justify-center" style={{ fontFamily: cutout.font === 'Slant' ? 'system-ui, sans-serif' : cutout.font, fontSize: `${cutout.fontSize}px`, textAlign: cutout.alignment as any, color: cutout.highlight ? '#ffffff' : cutout.color, backgroundColor: cutout.highlight ? cutout.color : 'transparent', fontWeight: 800, fontStyle: cutout.font === 'Slant' ? 'italic' : 'normal', padding: cutout.highlight ? '4px 8px' : '0' }}>{cutout.text}</div>
                      ) : (
                        <img src={`https://images.unsplash.com/photo-${cutout.image}?w=800&fit=crop`} className="w-full h-full object-cover rounded-[16px]" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex-1 max-w-[460px] flex flex-col gap-7 pt-1">
              <div>
                <label className="block text-[13px] text-gray-700 mb-2 ml-1">Title</label>
                <input type="text" placeholder="Add a title" className="w-full outline-none border border-gray-300 hover:border-gray-400 rounded-[16px] px-5 py-4 text-[16px] focus:ring-[4px] focus:ring-[#3b82f6]/30 transition-all placeholder:text-gray-500" />
              </div>
              <div>
                <label className="block text-[13px] text-gray-700 mb-2 ml-1">Description</label>
                <textarea placeholder="Add a description" className="w-full outline-none border border-gray-300 hover:border-gray-400 rounded-[16px] px-5 py-4 text-[16px] min-h-[140px] resize-none focus:ring-[4px] focus:ring-[#3b82f6]/30 transition-all placeholder:text-gray-500" />
              </div>
              <div>
                <label className="block text-[13px] text-gray-700 mb-2 ml-1">Board</label>
                <div className="w-full outline-none border border-gray-300 hover:border-gray-400 rounded-[16px] px-5 py-3.5 flex items-center justify-between cursor-pointer focus:ring-[4px] focus:ring-[#3b82f6]/30 transition-all">
                  <div className="flex items-center gap-3.5">
                    <div className="w-8 h-8 rounded-[8px] bg-[#e9e9e9]"></div>
                    <span className="text-[16px] font-medium text-[#111]">Profile</span>
                  </div>
                  <ChevronDown size={20} className="text-gray-500" />
                </div>
              </div>
              <div className="flex items-center justify-between py-2 border-t border-transparent mt-1">
                <div>
                  <h3 className="text-[16px] font-bold tracking-tight text-[#111]">Enable remixing</h3>
                  <p className="text-[14px] text-gray-500 mt-0.5">Let others create their own collage from yours.</p>
                </div>
                <button
                  onClick={() => setRemixing(!remixing)}
                  className={`w-[48px] h-[28px] rounded-full relative transition-[background-color,border] shadow-inner flex items-center shrink-0 ml-4 ${remixing ? 'bg-[#505bf0]' : 'bg-[#e9e9e9]'}`}
                >
                  <div className={`w-[24px] h-[24px] rounded-full bg-white absolute shadow-[0_1px_3px_rgba(0,0,0,0.3)] transition-transform ${remixing ? 'translate-x-[22px]' : 'translate-x-[2px]'}`}></div>
                </button>
              </div>
              <div className="mt-1">
                <label className="block text-[13px] text-gray-700 mb-2 ml-1">Alt Text</label>
                <textarea placeholder="Add visual details" className="w-full outline-none border border-gray-300 hover:border-gray-400 rounded-[16px] px-5 py-4 text-[16px] min-h-[120px] resize-none focus:ring-[4px] focus:ring-[#3b82f6]/30 transition-all placeholder:text-gray-500" />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div
          className="h-screen flex relative overflow-hidden"
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >

      {/* Left Sidebar - Cutouts list */}
      <div className="w-[300px] border-r border-[#E9E9E9] flex flex-col shrink-0 z-20 shadow-[2px_0_10px_rgba(0,0,0,0.02)]">
        <div className="h-[80px] flex items-center px-4 gap-4 mt-2">
          <Link href={backHref} className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors">
            <X size={26} strokeWidth={2} />
          </Link>
          <h1 className="text-[20px] font-bold tracking-tight">Create Collage</h1>
        </div>

        <div className="px-6 py-2">
          <h2 className="text-[14px] font-bold mb-1">Cutouts</h2>
          <p className="text-[12px] text-gray-500 leading-tight mb-4">Select a cutout to edit or drag to reorder</p>

          <div className="flex flex-col gap-2">
            {/* Cutouts List Reordered for layering representation */}
            {[...cutouts].reverse().map((cutout, idx) => (
              <div
                key={cutout.id}
                onClick={() => selectCutout(cutout.id)}
                className={`flex items-center gap-3 p-2 rounded-[16px] cursor-pointer transition-colors border-2 ${cutout.selected ? 'bg-[#E9E9E9] border-transparent' : 'border-transparent hover:bg-gray-50'}`}
              >
                <div className="pl-1 cursor-grab">
                  <GripHorizontal size={16} className="text-gray-400 shrink-0" />
                </div>
                {cutout.type === 'text' ? (
                  <div className="w-9 h-9 rounded bg-[#E9E9E9] flex items-center justify-center shrink-0 border border-gray-200">
                    <span className="font-serif font-bold text-lg">A</span>
                  </div>
                ) : (
                  <div className="w-9 h-9 rounded bg-white overflow-hidden shrink-0 shadow-sm border border-gray-100">
                    <img src={`https://images.unsplash.com/photo-${cutout.image}?w=100&h=100&fit=crop`} className="w-full h-full object-cover" />
                  </div>
                )}
                <span className="text-[13px] font-medium flex-1 truncate">{cutout.type === 'text' ? 'Text' : `Cutout ${cutouts.length - idx}`}</span>
                <button className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-gray-300 mr-1">
                  <MoreHorizontal size={14} />
                </button>
              </div>
            ))}

            {/* Background Base */}
            <div className="flex items-center gap-3 p-2 mt-2 rounded-[16px] opacity-70">
              <Lock size={15} className="text-gray-500 shrink-0 ml-1.5" />
              <div className="w-9 h-9 rounded bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIiAvPgo8cGF0aCBkPSJNMCAwbDR2NEgwek00IDRsNHY0SDR6IiBmaWxsPSIjZjBmMGYwIiAvPgo8L3N2Zz4=')] border border-gray-200 shrink-0 ml-[2px]"></div>
              <span className="text-[13px] font-medium flex-1 pl-1">Background</span>
            </div>
          </div>
        </div>
      </div>

      {/* Center Canvas Application */}
      <div className="flex-1 flex flex-col relative bg-white overflow-hidden min-w-[300px]">

        {/* Canvas Top Toolbar (global actions) */}
        <div className="absolute top-6 right-6 flex items-center justify-end gap-3 z-10">
          {isSaving && (
            <span className="text-[14px] font-semibold text-[#767676] mr-2">Saving...</span>
          )}
          <button
            disabled={cutouts.length === 0}
            className={`w-10 h-10 flex items-center justify-center rounded-full transition-colors ${cutouts.length === 0 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-gray-100'}`}
          >
            <Undo2 size={24} strokeWidth={2} />
          </button>
          <button
            disabled={cutouts.length === 0}
            className={`w-10 h-10 flex items-center justify-center rounded-full transition-colors ${cutouts.length === 0 || true ? 'text-gray-300 cursor-not-allowed' : 'hover:bg-gray-100'}`}
          >
            <Redo2 size={24} strokeWidth={2} />
          </button>
          <div className="relative">
            <button
              onClick={() => setShowMoreMenu(!showMoreMenu)}
              disabled={cutouts.length === 0}
              className={`w-10 h-10 flex items-center justify-center rounded-full transition-colors ${cutouts.length === 0 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-gray-100'}`}
            >
              <MoreHorizontal size={24} strokeWidth={2} />
            </button>

            {showMoreMenu && (
              <div className="absolute top-12 right-0 w-[240px] bg-white rounded-2xl shadow-[0_0_24px_rgba(0,0,0,0.1)] border border-gray-100 py-3 z-[60] animate-in fade-in slide-in-from-top-2 duration-200">
                <button 
                  onClick={() => setShowDeleteModal(true)}
                  className="w-[90%] mx-auto block text-left px-4 py-3 hover:bg-gray-100 rounded-xl transition-colors font-bold text-[16px] text-black"
                >
                  Delete draft
                </button>
                <div className="mx-4 my-1 h-[1px] bg-gray-50 invisible"></div>
                <button 
                  onClick={() => { setCutouts([]); setShowMoreMenu(false); }}
                  className="w-[90%] mx-auto block text-left px-4 py-3 hover:bg-gray-100 rounded-xl transition-colors font-bold text-[16px] text-black"
                >
                  Start a new collage
                </button>
              </div>
            )}
          </div>
          <button
            onClick={() => setStep('publish')}
            disabled={cutouts.length === 0}
            className={`px-5 py-2.5 rounded-2xl font-bold text-[15px] transition-colors ml-1 ${cutouts.length === 0
              ? 'bg-[#efefef] text-[#767676] cursor-not-allowed'
              : 'bg-[#e60023] text-white hover:bg-[#ad081b] shadow-sm'
              }`}
          >
            Next
          </button>
        </div>

        {/* The Grid Canvas */}
        <div className="flex-1 flex items-center justify-center p-8 pb-16" onClick={() => setCutouts(cutouts.map(c => ({ ...c, selected: false })))}>
          <div
            className="w-full max-w-[600px] h-[85%] rounded-[32px] overflow-hidden relative"
            style={{
              backgroundColor: '#f8f8f8',
              backgroundImage: 'radial-gradient(#d3d3d3 2px, transparent 2px)',
              backgroundSize: '24px 24px'
            }}
          >
            {/* The Cutouts rendering */}
            {cutouts.map(cutout => (
              <div
                key={cutout.id}
                onMouseDown={(e) => handleMouseDown(e, cutout.id)}
                onClick={(e) => e.stopPropagation()}
                className={`absolute group ${cutout.selected ? 'ring-[2.5px] ring-[#A233FF] ring-offset-0 z-20' : 'hover:ring-2 hover:ring-[#A233FF]/50 z-10 cursor-pointer'} 
                  ${cutout.selected && draggingId === cutout.id ? 'cursor-grabbing' : (cutout.selected ? 'cursor-move' : 'cursor-pointer')}`}
                style={{
                  left: cutout.x,
                  top: cutout.y,
                  width: cutout.width,
                  height: cutout.height
                }}
              >
                {cutout.type === 'text' ? (
                  <textarea
                    value={cutout.text}
                    onFocus={() => selectCutout(cutout.id)}
                    onMouseDown={(e) => { e.stopPropagation(); selectCutout(cutout.id); }}
                    onChange={(e) => {
                      setCutouts(cutouts.map(c => c.id === cutout.id ? { ...c, text: e.target.value } : c))
                    }}
                    className="w-full h-full bg-transparent resize-none outline-none overflow-hidden flex items-center justify-center m-0"
                    style={{
                      fontFamily: cutout.font === 'Slant' ? 'system-ui, sans-serif' : cutout.font,
                      fontSize: `${cutout.fontSize}px`,
                      textAlign: cutout.alignment,
                      color: cutout.highlight ? '#ffffff' : cutout.color,
                      backgroundColor: cutout.highlight ? cutout.color : 'transparent',
                      fontWeight: 800,
                      fontStyle: cutout.font === 'Slant' ? 'italic' : 'normal',
                      padding: cutout.highlight ? '4px 8px' : '0'
                    }}
                  />
                ) : (
                  <img
                    src={`https://images.unsplash.com/photo-${cutout.image}?w=800&fit=crop`}
                    className="w-full h-full object-cover select-none pointer-events-none rounded-[16px] overflow-hidden"
                    draggable={false}
                  />
                )}

                {/* Purple Outlines & Adjust Handles when Selected */}
                {cutout.selected && (
                  <>
                    <div className="absolute -top-[32px] left-1/2 -translate-x-1/2 w-3.5 h-3.5 border-[2px] border-[#A233FF] rounded-full bg-white cursor-grab"></div>
                    <div className="absolute -top-[30px] left-1/2 -translate-x-1/2 w-[2.5px] h-[30px] bg-[#A233FF] -z-10"></div>
                    <div className="absolute -top-1.5 -left-1.5 w-3.5 h-3.5 border-[2px] border-[#A233FF] rounded-full bg-white cursor-nwse-resize"></div>
                    <div className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 border-[2px] border-[#A233FF] rounded-full bg-white cursor-nesw-resize"></div>
                    <div className="absolute -bottom-1.5 -left-1.5 w-3.5 h-3.5 border-[2px] border-[#A233FF] rounded-full bg-white cursor-nesw-resize"></div>
                    <div className="absolute -bottom-1.5 -right-1.5 w-3.5 h-3.5 border-[2px] border-[#A233FF] rounded-full bg-white cursor-nwse-resize"></div>

                    {/* Floating Action Menu below the selected cutout - Hide for Text */}
                    {cutout.type !== 'text' && (
                      <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 bg-black/90 text-white px-3.5 py-2.5 rounded-2xl flex items-center justify-center gap-5 shadow-2xl">
                        <button onClick={(e) => { e.stopPropagation(); duplicateSelected(); }} className="hover:text-gray-300 transition-colors" aria-label="Duplicate">
                          <Copy size={20} strokeWidth={2} />
                        </button>
                        <button onClick={(e) => { e.stopPropagation(); deleteSelected(); }} className="hover:text-gray-300 transition-colors" aria-label="Delete">
                          <Trash2 size={20} strokeWidth={2} />
                        </button>
                        <button onClick={(e) => e.stopPropagation()} className="hover:text-gray-300 transition-colors relative" aria-label="Edit Cutout">
                          <Scissors size={20} strokeWidth={2} />
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Editing Tool Bar */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-max flex items-center justify-center gap-6 p-2 rounded-full cursor-default pointer-events-auto">
          <button onClick={handleAddText} className="w-12 h-12 flex items-center justify-center hover:bg-gray-100 rounded-2xl transition-colors text-[#111]">
            <svg aria-hidden="true" aria-label="" className="aTSQd5 hL9n03 _ByyDT" height="24" role="img" viewBox="0 0 24 24" width="24"><path d="M8 2v2h1c.29 0 .49.28.4.55L4.71 17.78A1.8 1.8 0 0 1 3 19H2v2h7v-2H6.41l1.42-4h8.34l1.42 4H15v2h7v-2h-1c-.77 0-1.46-.49-1.72-1.22L14.6 4.55a.4.4 0 0 1 .39-.55h1V2zm3.7 2h.6l3.17 9H8.53z"></path></svg>
          </button>
          <button className="w-12 h-12 flex items-center justify-center hover:bg-gray-100 rounded-2xl transition-colors text-[#111]">
            <svg aria-hidden="true" aria-label="" className="aTSQd5 hL9n03 _ByyDT" height="24" role="img" viewBox="0 0 24 24" width="24"><path d="M3.85 2.7c-.8.47-1.6 1.3-2.05 1.9L.2 3.4A10 10 0 0 1 2.84.97a4 4 0 0 1 1.92-.6c.76 0 1.48.33 2.02 1 .46.58.56 1.25.47 1.87a5 5 0 0 1-.64 1.72c-.52.93-1.3 1.94-2.04 2.88q-.15.22-.31.4a14 14 0 0 0-1.87 2.86c-.15.38-.16.6-.14.73.02.07.06.18.28.32.19.12.4.15.73.03q.57-.2 1.42-1a37 37 0 0 0 3.67-4.49l.05-.06a35 35 0 0 1 3.78-4.59 5.5 5.5 0 0 1 2.07-1.3 2.5 2.5 0 0 1 2.4.5c.81.7.92 1.68.74 2.55a9 9 0 0 1-1.18 2.7c-1.08 1.77-2.76 3.84-4.39 5.85l-.23.29a52 52 0 0 0-4.36 5.9q-.73 1.29-.81 2c-.06.43.05.57.18.67.17.12.35.17.66.08q.55-.15 1.45-.88c1.19-1 2.52-2.56 3.97-4.25v-.01a41 41 0 0 1 4.38-4.64 8 8 0 0 1 2.29-1.43c.8-.3 1.7-.37 2.56.02q1.13.5 1.61 1.55c.32.66.4 1.4.33 2.13a10.5 10.5 0 0 1-1.77 4.5 16 16 0 0 1-3.59 3.92C17.14 23.23 15.56 24 14 24v-2c.94 0 2.09-.49 3.28-1.4 1.17-.9 2.28-2.13 3.12-3.43a8.5 8.5 0 0 0 1.45-3.58 2 2 0 0 0-.13-1.1q-.15-.35-.63-.58c-.26-.11-.59-.13-1.05.04q-.73.27-1.7 1.08a39 39 0 0 0-4.13 4.4l-.1.12a38 38 0 0 1-4.13 4.39 6 6 0 0 1-2.16 1.26c-.8.23-1.66.17-2.42-.4-.87-.65-1.09-1.6-.97-2.53.12-.87.54-1.81 1.07-2.74a53 53 0 0 1 4.53-6.16l.19-.23a60 60 0 0 0 4.28-5.7q.78-1.28.93-2.04c.1-.47-.02-.59-.08-.64-.17-.15-.3-.17-.53-.1q-.45.1-1.28.85a34 34 0 0 0-3.58 4.37l-.04.06a38 38 0 0 1-3.86 4.7 7 7 0 0 1-2.11 1.42c-.8.3-1.67.3-2.48-.21A2.5 2.5 0 0 1 .29 12.2c-.12-.65.02-1.3.24-1.85a16 16 0 0 1 2.15-3.33q.15-.22.32-.42c.74-.96 1.43-1.84 1.86-2.62q.37-.67.41-1.03.03-.28-.05-.34c-.16-.2-.3-.24-.46-.24q-.3-.01-.91.32"></path></svg>
          </button>
          <button className="w-12 h-12 flex items-center justify-center hover:bg-gray-100 rounded-2xl transition-colors text-[#111]">
            <svg aria-hidden="true" aria-label="" className="aTSQd5 hL9n03 _ByyDT" height="24" role="img" viewBox="0 0 24 24" width="24"><path d="M18 8a2 2 0 1 0-4 0 2 2 0 0 0 4 0M5 1a4 4 0 0 0-4 4v14a4 4 0 0 0 4 4h14a4 4 0 0 0 4-4V5a4 4 0 0 0-4-4zm16 4v9h-4.17a5.8 5.8 0 0 1-4.12-1.7l-.24-.24A7.04 7.04 0 0 0 3 11.63V5c0-1.1.9-2 2-2h14a2 2 0 0 1 2 2M3 19v-4.59l.94-.94a5.04 5.04 0 0 1 7.12 0l.23.24A7.8 7.8 0 0 0 16.83 16H21v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2"></path></svg>
          </button>
        </div>
      </div>

      {/* Right Sidebar - Ideas Explorer Component */}
      <div className="w-[500px] border-l border-[#E9E9E9] flex flex-col shrink-0 z-20 shadow-[-2px_0_10px_rgba(0,0,0,0.02)]">

        {(() => {
          const selectedText = cutouts.find(c => c.selected && c.type === 'text');
          if (selectedText) {
            return (
              <div className="flex flex-col h-full bg-white relative z-10 w-full">
                <div className="h-[80px] flex items-center justify-between px-6">
                  <h2 className="text-[16px] font-bold">Format text</h2>
                  <button onClick={() => updateSelectedCutout({ selected: false })} className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors">
                    <X size={20} />
                  </button>
                </div>

                <div className="px-6 flex flex-col gap-6">
                  {/* Font */}
                  <div className="flex items-center justify-between">
                    <span className="text-[14px] font-medium">Font</span>
                    <div className="relative border border-[#ccc] rounded-[12px] flex items-center justify-between w-[200px] hover:bg-gray-50 overflow-hidden">
                      <select
                        value={selectedText.font}
                        onChange={(e) => updateSelectedCutout({ font: e.target.value })}
                        className="w-full h-full appearance-none bg-transparent outline-none px-4 py-2.5 text-[14px] font-bold italic cursor-pointer z-10"
                      >
                        <option value="Slant" className="font-bold italic">Slant</option>
                        <option value="Arial" className="font-sans not-italic font-normal">Arial</option>
                        <option value="Courier New" className="font-mono not-italic font-normal">Courier New</option>
                        <option value="Georgia" className="font-serif not-italic font-normal">Georgia</option>
                        <option value="Times New Roman" className="font-serif not-italic font-normal">Times New Roman</option>
                        <option value="Verdana" className="font-sans not-italic font-normal">Verdana</option>
                      </select>
                      <ChevronDown size={16} className="text-gray-500 absolute right-3 z-0 pointer-events-none" />
                    </div>
                  </div>

                  {/* Font Size */}
                  <div className="flex items-center justify-between">
                    <span className="text-[14px] font-medium">Font size</span>
                    <div className="relative border border-[#ccc] rounded-[12px] flex items-center justify-between w-[120px] hover:bg-gray-50 overflow-hidden">
                      <select
                        value={selectedText.fontSize}
                        onChange={(e) => updateSelectedCutout({ fontSize: parseInt(e.target.value, 10) })}
                        className="w-full h-full appearance-none bg-transparent outline-none px-4 py-2.5 text-[14px] font-medium cursor-pointer z-10"
                      >
                        {[16, 20, 24, 28, 32, 40, 48, 56, 64, 72, 96, 128].map(size => (
                          <option key={size} value={size}>{size}</option>
                        ))}
                      </select>
                      <ChevronDown size={16} className="text-gray-500 absolute right-3 z-0 pointer-events-none" />
                    </div>
                  </div>

                  {/* Alignment */}
                  <div className="flex items-center justify-between">
                    <span className="text-[14px] font-medium">Alignment</span>
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateSelectedCutout({ alignment: 'left' })} className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${selectedText.alignment === 'left' ? 'bg-[#E9E9E9]' : 'hover:bg-gray-100'}`}>
                        <AlignLeft size={18} className="text-black" />
                      </button>
                      <button onClick={() => updateSelectedCutout({ alignment: 'center' })} className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${selectedText.alignment === 'center' ? 'bg-[#E9E9E9]' : 'hover:bg-gray-100'}`}>
                        <AlignCenter size={18} className="text-black" />
                      </button>
                      <button onClick={() => updateSelectedCutout({ alignment: 'right' })} className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${selectedText.alignment === 'right' ? 'bg-[#E9E9E9]' : 'hover:bg-gray-100'}`}>
                        <AlignRight size={18} className="text-black" />
                      </button>
                    </div>
                  </div>

                  {/* Color */}
                  <div className="flex items-center justify-between">
                    <span className="text-[14px] font-medium">Color</span>
                    <div className="flex items-center justify-between bg-[#E9E9E9] rounded-full w-[70px] h-[36px] px-1 cursor-pointer">
                      <div className="w-8 h-8 rounded-full shadow-sm flex items-center justify-center relative overflow-hidden" style={{ backgroundColor: selectedText.color || '#000000' }}>
                        <input
                          type="color"
                          value={selectedText.color || '#000000'}
                          onChange={(e) => updateSelectedCutout({ color: e.target.value })}
                          className="absolute inset-0 w-full h-[200%] opacity-0 cursor-pointer"
                        />
                      </div>
                      <ChevronDown size={14} className="text-gray-500 mr-2" />
                    </div>
                  </div>

                  {/* Highlight */}
                  <div className="flex items-center justify-between">
                    <span className="text-[14px] font-medium">Highlight</span>
                    <div className="flex items-center gap-3">
                      <button onClick={() => updateSelectedCutout({ highlight: false })} className={`w-9 h-9 flex items-center justify-center rounded-[8px] ${!selectedText.highlight ? 'bg-[#E9E9E9]' : 'hover:bg-gray-100'}`}>
                        <span className="font-serif font-bold text-[14px] border border-black rounded-[4px] px-1.5 bg-transparent">A</span>
                      </button>
                      <button onClick={() => updateSelectedCutout({ highlight: true })} className={`w-9 h-9 flex items-center justify-center rounded-[8px] ${selectedText.highlight ? 'bg-[#E9E9E9]' : 'hover:bg-gray-100'}`}>
                        <span className="font-serif font-bold text-[14px] text-white bg-black rounded-[4px] px-1.5 border border-black">A</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          }
          return (
            <>
              {/* Search Header Area */}
              <div className="p-5 pt-8">
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                    <Search size={18} strokeWidth={2.5} />
                  </div>
                  <input
                    type="text"
                    placeholder="Search for ideas to collage"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="w-full h-12 bg-[#e5e5e0] rounded-xl pl-11 pr-4 outline-none text-[15px] font-medium placeholder:text-gray-500 focus:ring-[3px] focus:ring-[#3b82f6]/40 transition-[box-shadow] hover:bg-[#dcdcdc]"
                  />
                </div>
              </div>

              {/* Tab Selection */}
              <div className="px-5 flex gap-4 mt-2 relative">
                {['More Ideas', 'Your boards', 'Drafts (1)'].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-3 text-[16px] font-semibold relative transition-colors ${activeTab === tab ? 'text-[#111]' : 'text-[#767676] hover:text-[#111]'}`}
                  >
                    {tab}
                    {activeTab === tab && (
                      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[3px] bg-[#111] rounded-t-full"></div>
                    )}
                  </button>
                ))}
              </div>

              {/* Two-Column Explorer Grid Container */}
              <div className="flex-1 overflow-y-auto p-5 content-start">
                <div className="columns-2 gap-3 space-y-3 pb-8">
                  {sidebarImages.map((img, i) => (
                    <div
                      key={i}
                      className="relative group rounded-2xl overflow-hidden cursor-pointer bg-gray-100 break-inside-avoid"
                    >
                      <img
                        src={`https://images.unsplash.com/photo-${img}?w=300&fit=crop`}
                        className="w-full h-auto object-cover opacity-95 group-hover:opacity-100 transition-opacity"
                      />

                      {/* Subtle Hover Selection Overlay */}
                      <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity"></div>

                      {/* Add to Canvas Button */}
                      <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-all transform translate-y-1 group-hover:translate-y-0">
                        <button
                          onClick={(e) => { e.stopPropagation(); handleAddCutout(img); }}
                          className="w-10 h-10 bg-white hover:bg-gray-100 rounded-2xl flex items-center justify-center text-black shadow-lg"
                          aria-label="Add to canvas"
                        >
                          <span className="text-[24px] font-light leading-none mb-0.5">+</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          );
        })()}
      </div>
    </div>
  )}
      {/* Shared Overlays (Always Rendered on Top) */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-[2px] z-[200] flex items-center justify-center p-4 animate-in fade-in duration-200">
           <div
             className="bg-white w-full max-w-[480px] rounded-[32px] p-8 relative shadow-[0_0_40px_rgba(0,0,0,0.1)] animate-in zoom-in-95 duration-200"
             onClick={(e) => e.stopPropagation()}
           >
              <button
                onClick={() => setShowDeleteModal(false)}
                className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center hover:bg-gray-100 rounded-full transition-colors"
              >
                <X size={24} strokeWidth={2.5} />
              </button>

              <h2 className="text-[28px] font-bold text-[#111] leading-tight mb-8">Are you sure?</h2>
              <p className="text-[16px] text-[#111] mb-12">
                Once you delete a draft, you can't undo it!
              </p>
              <div className="flex justify-end gap-3">
                 <button onClick={() => setShowDeleteModal(false)} className="px-6 py-4 bg-[#efefef] hover:bg-[#e2e2e2] text-black rounded-2xl font-bold transition-colors">Cancel</button>
                 <button onClick={handleDeleteDraft} className="px-6 py-4 bg-[#e60023] hover:bg-[#ad081b] text-white rounded-2xl font-bold transition-colors">Delete</button>
              </div>
           </div>
        </div>
      )}

      {showToast && (
        <div className="fixed bottom-12 left-1/2 -translate-x-1/2 bg-[#333333] text-white px-4 py-2.5 rounded-[18px] flex items-center gap-4 shadow-[0_4px_30px_rgba(0,0,0,0.3)] z-[100] min-w-[340px] border border-white/5 animate-in slide-in-from-bottom-6 transition-all">
          {toastMessage.includes('published') && (
            <div className="w-10 h-10 rounded-[8px] overflow-hidden bg-gray-600 flex-shrink-0">
              {lastPublishedImage && (
                <img src={`https://images.unsplash.com/photo-${lastPublishedImage}?w=100&h=100&fit=crop`} className="w-full h-full object-cover" />
              )}
            </div>
          )}
          <p className="text-[16px] font-medium flex-1">{toastMessage}</p>
          {toastMessage.includes('published') && (
            <Link
              href={`/pin/collage-123`}
              className="px-4 py-2.5 bg-white text-black rounded-2xl font-bold text-[14px] hover:bg-gray-100 transition-colors"
            >
              View
            </Link>
          )}
        </div>
      )}
    </div>
  )
}
