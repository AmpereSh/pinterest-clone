"use client";
import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Navbar } from "@/components/navbar/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { mockPins } from "@/lib/data";
import { Heart, Download, Share2, MoreHorizontal, ArrowLeft, MessageCircle, ChevronDown, ExternalLink } from "lucide-react";
import Link from "next/link";

export default function PinDetailPage() {
  const params = useParams();
  const router = useRouter();
  const isCollage = params.id === "collage-123";
  
  const pin = isCollage ? {
    id: "collage-123",
    image: "https://images.unsplash.com/photo-1633167606207-d840b5070fc2?w=800&fit=crop", // placeholder collage
    title: "My Creative Collage",
    description: "Created with the new collage tool. #creative #collage",
    user: { name: "John Doe", avatar: "https://i.pravatar.cc/150?u=current" },
    likes: 151
  } : (mockPins.find((p) => p.id === params.id) || mockPins[0]);
  
  const [isSaved, setIsSaved] = useState(false);
  const [likes, setLikes] = useState(pin.likes);

  const relatedPins = mockPins.filter((p) => p.id !== pin.id).slice(0, 12);

  return (
    <div className="min-h-screen bg-white">
      <Sidebar />
      <div className="lg:ml-[72px] flex flex-col">
        <Navbar />
        
        <main className="flex-1 pt-20 px-4 md:px-8 pb-20">
          {/* Back Button */}
          <button
            onClick={() => router.back()}
            className="fixed top-24 left-24 w-10 h-10 flex items-center justify-center hover:bg-gray-100 rounded-full transition-colors z-10"
          >
            <ArrowLeft className="w-5 h-5 text-black" strokeWidth={2.5} />
          </button>

          <div className="max-w-[1012px] mx-auto">
            {/* Main Pin Card */}
            <div className="bg-white rounded-[32px] shadow-[0_1px_20px_0_rgba(0,0,0,0.1)] flex flex-col md:flex-row overflow-hidden min-h-[600px]">
              
              {/* Image Side */}
              <div className="md:w-1/2 bg-[#f8f8f8] flex items-center justify-center relative group min-h-[400px]">
                <img
                  src={pin.image}
                  alt={pin.title}
                  className="w-full h-full object-contain"
                />
                <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity">
                   <button className="w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-lg hover:bg-white">
                      <ExternalLink size={20} />
                   </button>
                </div>
              </div>

              {/* Action Side */}
              <div className="md:w-1/2 flex flex-col p-8">
                {/* Upper Toolbar */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-1">
                    <button className="p-3 hover:bg-gray-100 rounded-full transition-colors relative flex items-center gap-1 group">
                       <Heart size={20} strokeWidth={2.5} />
                       <span className="text-[16px] font-bold">{pin.likes}</span>
                    </button>
                    <button className="p-3 hover:bg-gray-100 rounded-full transition-colors">
                      <MessageCircle size={24} strokeWidth={2} />
                    </button>
                    <button className="p-3 hover:bg-gray-100 rounded-full transition-colors">
                      <Share2 size={24} strokeWidth={2} />
                    </button>
                    <button className="p-3 hover:bg-gray-100 rounded-full transition-colors">
                       <MoreHorizontal size={24} strokeWidth={2} />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button className="flex items-center gap-1 px-4 py-3 hover:bg-gray-100 rounded-full font-bold transition-colors">
                       <span>Profile</span>
                       <ChevronDown size={16} />
                    </button>
                    <button
                      onClick={() => setIsSaved(!isSaved)}
                      className={`px-6 py-3.5 rounded-full font-bold transition-all ${
                        isSaved ? "bg-black text-white" : "bg-[#E60023] text-white hover:bg-[#ad081b]"
                      }`}
                    >
                      {isSaved ? "Saved" : "Save"}
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto no-scrollbar">
                  <h1 className="text-[36px] font-bold leading-tight mb-4 tracking-tight">
                    {pin.title}
                  </h1>
                  <p className="text-[16px] text-[#111] leading-relaxed mb-8">
                    {pin.description}
                  </p>

                  {/* Creator Info */}
                  <div className="flex items-center justify-between mb-10">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-100 border border-gray-100 flex-shrink-0">
                        <img src={pin.user.avatar} alt={pin.user.name} />
                      </div>
                      <div>
                        <p className="font-bold text-[16px]">{pin.user.name}</p>
                        <p className="text-[#5f5f5f] text-[14px]">1.2M followers</p>
                      </div>
                    </div>
                    <button className="px-5 py-3 bg-[#efefef] hover:bg-[#e2e2e2] rounded-full font-bold transition-colors">
                      Follow
                    </button>
                  </div>

                  {/* Comments Section placeholder */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                       <h3 className="text-[20px] font-bold">Comments</h3>
                       <ChevronDown size={24} />
                    </div>
                    <p className="text-[#767676] text-[15px]">No comments yet! Add one to start the conversation.</p>
                  </div>
                </div>

                {/* Footer action */}
                <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between">
                   <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#fbd4d6] flex items-center justify-center font-bold">J</div>
                      <input type="text" placeholder="Add a comment" className="bg-[#efefef] border-transparent outline-none p-4 rounded-full w-[240px] text-[16px]" />
                   </div>
                   <button className="p-3 hover:bg-gray-100 rounded-full transition-colors">
                      <Heart size={24} strokeWidth={2} />
                   </button>
                </div>
              </div>
            </div>

            {/* More Like This section */}
            <div className="mt-20">
              <h2 className="text-[21px] font-bold text-center mb-8">More like this</h2>
              <div className="columns-2 md:columns-3 lg:columns-6 gap-4 space-y-4">
                {relatedPins.map((relatedPin) => (
                  <Link
                    key={relatedPin.id}
                    href={`/pin/${relatedPin.id}`}
                    className="block rounded-2xl overflow-hidden hover:opacity-90 transition-opacity break-inside-avoid shadow-sm border border-gray-50"
                  >
                    <img
                      src={relatedPin.image}
                      alt={relatedPin.title}
                      className="w-full h-auto object-cover"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

