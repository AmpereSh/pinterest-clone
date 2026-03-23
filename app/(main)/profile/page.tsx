'use client'

import { useEffect, useState, useRef } from 'react'
import Link from 'next/link'
import { PinGrid } from '@/components/pins/PinGrid'
import { SlidersHorizontal } from 'lucide-react'
import { Pin } from '@/lib/data/pins'

export default function ProfilePage() {
   const [savedPins, setSavedPins] = useState<Pin[]>([])
   const [isCreateOpen, setIsCreateOpen] = useState(false)
   const [isBoardModalOpen, setIsBoardModalOpen] = useState(false)
   const [boardName, setBoardName] = useState('')
   const [isSecret, setIsSecret] = useState(false)
   const createRef = useRef<HTMLDivElement>(null)

   const loadSavedPins = () => {
      const pins = JSON.parse(localStorage.getItem('savedPins') || '[]')
      setSavedPins(pins)
   }

   useEffect(() => {
      const handleClickOutside = (e: MouseEvent) => {
         if (createRef.current && !createRef.current.contains(e.target as Node)) {
            setIsCreateOpen(false)
         }
      }
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
   }, [])

   useEffect(() => {
      loadSavedPins()
      window.addEventListener('savedPinsUpdated', loadSavedPins)
      return () => window.removeEventListener('savedPinsUpdated', loadSavedPins)
   }, [])

   return (
      <div className="w-full pt-8 pb-16 bg-white min-h-screen">
         <div className="max-w-full mx-auto">

            {/* Top Header Row */}
            <div className="flex justify-between items-start mb-10">
               <div>
                  <h1 className="text-[36px] font-bold text-[#111] tracking-tight">Your saved ideas</h1>

                  {/* Tabs */}
                  <div className="flex gap-6 mt-8">
                     <button className="text-[16px] font-semibold text-[#111] pb-2 border-b-[3px] border-transparent hover:border-gray-200 transition-colors">Pins</button>
                     <button className="text-[16px] font-bold text-[#111] pb-2 border-b-[3px] border-[#111] rounded-sm">Boards</button>
                     <button className="text-[16px] font-semibold text-[#111] pb-2 border-b-[3px] border-transparent hover:border-gray-200 transition-colors">Collages</button>
                  </div>
               </div>

               <div className="flex items-center gap-6 mt-2">
                  <div className="flex items-center gap-3">
                     <div className="w-12 h-12 rounded-full bg-[#fbd4d6] flex items-center justify-center text-xl font-bold text-black">
                        J
                     </div>
                     <div className="flex flex-col">
                        <span className="text-[15px] font-bold text-[#111] leading-tight">John Doe</span>
                        <span className="text-[12px] text-[#555] mt-0.5">0 following</span>
                     </div>
                  </div>
                  <button className="px-6 py-3 bg-[#e9e9e9] hover:bg-[#e0e0e0] rounded-2xl text-[15px] font-bold text-[#111] transition-colors">
                     Share profile
                  </button>
               </div>
            </div>

            {/* Filter and Create Row */}
            <div className="flex justify-between items-center mb-8">
               <div className="flex items-center gap-3">
                  <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors mr-1">
                     <SlidersHorizontal size={22} className="text-[#111]" strokeWidth={2.5} />
                  </button>
                  <button className="px-4 py-2 bg-[#e9e9e9] hover:bg-[#e0e0e0] rounded-xl text-[14px] font-bold text-[#111] transition-colors">
                     Group
                  </button>
                  <button className="px-4 py-2 bg-[#e9e9e9] hover:bg-[#e0e0e0] rounded-xl text-[14px] font-bold text-[#111] transition-colors">
                     Secret
                  </button>
               </div>

               <div className="relative" ref={createRef}>
                  <button
                     onClick={() => setIsCreateOpen(!isCreateOpen)}
                     className="px-6 py-3 bg-[#e60023] hover:bg-[#ad081b] text-white rounded-2xl text-[15px] font-bold transition-colors"
                  >
                     Create
                  </button>

                  {isCreateOpen && (
                     <div className="absolute right-0 top-full mt-2 w-[360px] bg-white rounded-[32px] shadow-[0_4px_30px_rgba(0,0,0,0.15)] border border-gray-100 overflow-hidden z-50 p-4 animate-in fade-in zoom-in-95 duration-200">
                        <h2 className="text-[18px] font-bold text-black mb-2 px-2 text-left w-full">Create</h2>
                        <div className="flex flex-col gap-1">
                           <Link
                              href="/pin-creation-tool"
                              onClick={() => setIsCreateOpen(false)}
                              className="flex items-center gap-4 p-2 rounded-2xl hover:bg-gray-100 transition-colors border-2 border-transparent focus:border-blue-600 text-left"
                           >
                              <div className="w-14 h-14 bg-[#E9E9E9] rounded-2xl flex items-center justify-center shrink-0">
                                 <svg aria-hidden="true" height="24" role="img" viewBox="0 0 24 24" width="24"><path fill="currentColor" d="M11 11H6v2h5v5h2v-5h5v-2h-5V6h-2zM5 1a4 4 0 0 0-4 4v14a4 4 0 0 0 4 4h14a4 4 0 0 0 4-4V5a4 4 0 0 0-4-4zm16 4v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h14a2 2 0 0 1 2 2"></path></svg>
                              </div>
                              <div className="flex flex-col">
                                 <span className="text-[16px] font-bold text-black">Pin</span>
                                 <span className="text-[14px] text-gray-500 leading-tight">Post your photos or videos and add links, stickers, effects and more</span>
                              </div>
                           </Link>

                           <button
                              onClick={() => { setIsBoardModalOpen(true); setIsCreateOpen(false); }}
                              className="flex items-center gap-4 p-2 rounded-2xl hover:bg-gray-100 transition-colors text-left"
                           >
                              <div className="w-14 h-14 bg-[#E9E9E9] rounded-2xl flex items-center justify-center shrink-0">
                                 <svg aria-hidden="true" height="24" role="img" viewBox="0 0 24 24" width="24"><path fill="currentColor" d="M23 5a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v14a4 4 0 0 0 4 4h14a4 4 0 0 0 4-4zm-10 6V3h6a2 2 0 0 1 2 2v6zm8 8a2 2 0 0 1-2 2h-6v-8h8zM5 3h6v18H5a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2"></path></svg>
                              </div>
                              <div className="flex flex-col">
                                 <span className="text-[16px] font-bold text-black">Board</span>
                                 <span className="text-[14px] text-gray-500 leading-tight">Organize a collection of your favorite Pins by creating a board</span>
                              </div>
                           </button>

                           <Link
                              href="/collage-creation-tool?from=profile"
                              onClick={() => setIsCreateOpen(false)}
                              className="flex items-center gap-4 p-2 rounded-2xl hover:bg-gray-100 transition-colors text-left"
                           >
                              <div className="w-14 h-14 bg-[#E9E9E9] rounded-2xl flex items-center justify-center shrink-0">
                                 <svg height="24" width="24" viewBox="0 0 24 24"><path d="M12 2a1 1 0 0 1 1 1v6a1 1 0 0 1-2 0V3a1 1 0 0 1 1-1zm6.5 1.5a1 1 0 0 1 0 1.41l-4.24 4.25a1 1 0 1 1-1.42-1.42l4.25-4.24a1 1 0 0 1 1.41 0zM22 12a1 1 0 0 1-1 1h-6a1 1 0 0 1 0-2h6a1 1 0 0 1 1 1zm-3.5 6.5a1 1 0 0 1-1.41 0l-4.25-4.24a1 1 0 1 1 1.42-1.42l4.24 4.25a1 1 0 0 1 0 1.41zM12 22a1 1 0 0 1-1-1v-6a1 1 0 0 1 2 0v6a1 1 0 0 1-1 1zm-6.5-1.5a1 1 0 0 1 0-1.41l4.24-4.25a1 1 0 1 1 1.42 1.42l-4.25 4.24a1 1 0 0 1-1.41 0zM2 12a1 1 0 0 1 1-1h6a1 1 0 0 1 0 2H3a1 1 0 0 1-1-1zm1.5-6.5a1 1 0 0 1 1.41 0l4.25 4.24a1 1 0 1 1-1.42 1.42L3.5 6.91a1 1 0 0 1 0-1.41z" fill="currentColor" /></svg>
                              </div>
                              <div className="flex flex-col">
                                 <span className="text-[16px] font-bold text-black">Collage</span>
                                 <span className="text-[14px] text-gray-500 leading-tight">Mix and match ideas to build your vision and create something new</span>
                              </div>
                           </Link>
                        </div>
                     </div>
                  )}
               </div>
            </div>

            {/* Boards Grid */}
            <div className="flex gap-6 relative">
               {/* Test Board */}
               <div className="flex flex-col gap-3 cursor-pointer group">
                  <div className="w-[240px] h-[160px] rounded-3xl overflow-hidden flex gap-1 bg-white border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
                     <div className="w-[160px] h-full bg-gray-200 relative">
                        <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=400&q=80" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out" />
                        {/* Private Lock Icon */}
                        <div className="absolute top-3 left-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm">
                           <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                        </div>
                     </div>
                     <div className="flex flex-col gap-1 w-[80px]">
                        <div className="flex-1 bg-[#e9e9e9]"></div>
                        <div className="flex-1 bg-[#e9e9e9]"></div>
                     </div>
                  </div>
                  <div>
                     <p className="text-[20px] font-bold text-[#111] leading-tight">test</p>
                     <div className="flex gap-2 items-center mt-1">
                        <p className="text-[12px] text-[#767676] font-medium">1 Pin</p>
                        <p className="text-[12px] text-[#767676] font-medium">1d</p>
                     </div>
                  </div>
               </div>

               {/* Create Board */}
               <div className="flex flex-col gap-2 cursor-pointer group">
                  <div className="w-[240px] h-[160px] rounded-3xl flex gap-0.5 bg-[#cacaca] relative items-center justify-center p-0 overflow-hidden hover:opacity-90 transition-opacity">
                     <div className="w-[160px] h-full bg-[#cacaca]"></div>
                     <div className="flex flex-col gap-0.5 w-[80px] h-full border-l border-white/50">
                        <div className="flex-1 bg-[#cacaca] border-b border-white/50"></div>
                        <div className="flex-1 bg-[#cacaca]"></div>
                     </div>
                     {/* Create Pill */}
                     <div className="absolute px-5 py-2.5 bg-white rounded-full font-bold text-[15px] text-black shadow-[0_2px_8px_rgba(0,0,0,0.1)]">
                        Create
                     </div>
                  </div>
               </div>
            </div>

            <hr className="w-full border-t border-gray-200 mt-14 mb-8" />

            {/* Unorganized Ideas Section */}
            <div className="flex justify-between items-center mb-8">
               <h2 className="text-[20px] font-bold text-[#111]">Unorganized ideas</h2>
               <button className="px-5 py-2 bg-[#e9e9e9] hover:bg-[#e0e0e0] rounded-xl text-[14px] font-bold text-[#111] transition-colors">
                  Organize
               </button>
            </div>

            {/* Saved Pins Grid */}
            <div className="min-h-[300px]">
               {savedPins.length > 0 ? (
                  <PinGrid pins={savedPins} />
               ) : (
                  <div className="flex flex-col items-center justify-center pt-10 text-gray-500 text-center">
                  </div>
               )}
            </div>

         </div>

         {/* Create Board Modal */}
         {isBoardModalOpen && (
            <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-[2px]">
               <div className="bg-white rounded-[32px] w-[700px] max-w-[90vw] overflow-hidden flex flex-col shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
                  {/* Modal Header */}
                  <div className="px-8 py-6 flex items-center justify-center relative border-b border-transparent">
                     <h2 className="text-[28px] font-bold text-[#111] tracking-tight text-center">Create a board</h2>
                     <button
                        onClick={() => setIsBoardModalOpen(false)}
                        className="absolute right-6 top-6 w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
                     >
                        <svg height="20" width="20" viewBox="0 0 24 24" aria-hidden="true" role="img" className="text-black">
                           <path fill="currentColor" d="M22.8 3.5 20.5 1.2 12 9.7 3.5 1.2 1.2 3.5l8.5 8.5-8.5 8.5 2.3 2.3 8.5-8.5 8.5 8.5 2.3-2.3-8.5-8.5z" />
                        </svg>
                     </button>
                  </div>

                  {/* Modal Body */}
                  <div className="px-8 pt-4 pb-10 flex flex-col gap-8 overflow-y-auto max-h-[80vh] mb-10">
                     {/* Board Preview Placeholder */}
                     <div className="flex justify-center">
                        <div className="w-[200px] h-[160px] bg-[#E9E9E9] rounded-[24px] flex">
                           <div className="flex-1 border-r border-white"></div>
                           <div className="w-1/3 flex flex-col">
                              <div className="flex-1 border-b border-white"></div>
                              <div className="flex-1"></div>
                           </div>
                        </div>
                     </div>

                     {/* Name Input */}
                     <div className="flex flex-col gap-2">
                        <label className="text-[12px] text-[#111] font-medium ml-4">Board name</label>
                        <div className="relative">
                           <input
                              type="text"
                              placeholder="Name your board"
                              value={boardName}
                              onChange={(e) => setBoardName(e.target.value)}
                              className="w-full px-6 py-4 rounded-[20px] border-2 border-[#CDCDCD] focus:border-[#0060df] outline-none transition-colors text-[16px] text-[#111] placeholder:text-gray-400"
                           />
                        </div>
                     </div>

                     {/* Secret Toggle */}
                     <div className="flex items-center justify-between">
                        <div className="flex flex-col">
                           <span className="text-[16px] font-bold text-[#111]">Make this board secret</span>
                           <span className="text-[14px] text-[#767676]">Only you and collaborators will see this board</span>
                        </div>
                        <button
                           onClick={() => setIsSecret(!isSecret)}
                           className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${isSecret ? 'bg-[#0060df]' : 'bg-[#E9E9E9]'}`}
                        >
                           <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isSecret ? 'translate-x-6' : 'translate-x-1'}`} />
                        </button>
                     </div>

                     {/* Group Board Option */}
                     <div className="flex items-center justify-between">
                        <div className="flex flex-col">
                           <span className="text-[16px] font-bold text-[#111]">Group board</span>
                           <span className="text-[14px] text-[#767676]">Invite others to collaborate on this board</span>
                        </div>
                        <button className="w-10 h-10 bg-[#E9E9E9] rounded-full flex items-center justify-center hover:bg-[#dcdcdc] transition-colors">
                           <svg height="18" width="18" viewBox="0 0 24 24" aria-hidden="true" role="img"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4zm11-4v2h-2v2h-2v-2h-2v-2h2V8h2v2h2z" fill="currentColor" /></svg>
                        </button>
                     </div>
                  </div>

                  {/* Modal Footer */}
                  <div className="px-8 pb-8 pt-4">
                     <button
                        disabled={!boardName.trim()}
                        onClick={() => setIsBoardModalOpen(false)}
                        className={`w-full py-4 rounded-[20px] font-bold text-[16px] transition-colors ${boardName.trim() ? 'bg-[#E60023] text-white hover:bg-[#ad081b]' : 'bg-[#E9E9E9] text-gray-400 cursor-not-allowed'}`}
                     >
                        Create
                     </button>
                  </div>
               </div>
            </div>
         )}
      </div>
   )
}
