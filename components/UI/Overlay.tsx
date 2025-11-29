import React, { useState } from 'react';
import { Info, Compass, Map, ShieldAlert, Mountain, Trees, ChevronDown, ChevronUp } from 'lucide-react';

const Overlay = () => {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="absolute top-0 left-0 w-full h-full pointer-events-none flex flex-col justify-between p-4 md:p-6 z-10">
      
      {/* Header */}
      <div className="flex justify-between items-start pointer-events-auto">
        <div className="bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-lg border-l-4 border-emerald-600 max-w-md">
            <h1 className="text-2xl font-bold text-gray-800 mb-1">মদীনার ভৌগোলিক মানচিত্র</h1>
            <p className="text-xs text-gray-500 font-mono">কৌশলগত প্রতিরক্ষা বিশ্লেষণ</p>
        </div>
      </div>

      {/* Legend / Info Panel */}
      <div className={`pointer-events-auto transition-all duration-300 ease-in-out bg-white/95 backdrop-blur-md rounded-xl shadow-2xl overflow-hidden self-start md:self-end mt-auto md:w-96 border border-gray-200 ${isExpanded ? 'max-h-[80vh]' : 'max-h-14'}`}>
        
        <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full flex items-center justify-between p-4 bg-emerald-50 hover:bg-emerald-100 transition-colors cursor-pointer border-b border-gray-100"
        >
            <div className="flex items-center gap-2 text-emerald-800 font-semibold">
                <Map className="w-5 h-5" />
                <span>মানচিত্র বিবরণ</span>
            </div>
            {isExpanded ? <ChevronDown className="w-5 h-5 text-emerald-700"/> : <ChevronUp className="w-5 h-5 text-emerald-700"/>}
        </button>

        <div className="p-4 space-y-4 overflow-y-auto max-h-[60vh]">
            <div className="space-y-3">
                
                {/* East */}
                <div className="flex gap-3 items-start">
                    <div className="bg-amber-100 p-2 rounded-lg mt-1">
                        <Mountain className="w-5 h-5 text-amber-700" />
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-800 text-sm">পূর্ব দিক (পাহাড়)</h3>
                        <p className="text-sm text-gray-600 leading-relaxed">
                            উঁচু এবং রুক্ষ পাহাড়। কোনো সেনাবাহিনীর পক্ষে এই দুর্গম পথ অতিক্রম করা অসম্ভব।
                        </p>
                    </div>
                </div>

                {/* West */}
                <div className="flex gap-3 items-start">
                    <div className="bg-amber-100 p-2 rounded-lg mt-1">
                        <Mountain className="w-5 h-5 text-amber-700" />
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-800 text-sm">পশ্চিম দিক (পাহাড়)</h3>
                        <p className="text-sm text-gray-600 leading-relaxed">
                            পূর্বদিকের মতোই রুক্ষ এবং দুর্গম পাহাড়। প্রাকৃতিকভাবে সুরক্ষিত।
                        </p>
                    </div>
                </div>

                {/* South */}
                <div className="flex gap-3 items-start">
                    <div className="bg-green-100 p-2 rounded-lg mt-1">
                        <Trees className="w-5 h-5 text-green-700" />
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-800 text-sm">দক্ষিণ দিক (বনু কুরায়জা)</h3>
                        <p className="text-sm text-gray-600 leading-relaxed">
                            ঘন জঙ্গল এবং বনু কুরায়জা ইহুদী গোত্রের দুর্গ। তারা চুক্তিবদ্ধ, তাই এই পথও নিরাপদ ভাবা হচ্ছে।
                        </p>
                    </div>
                </div>

                {/* North */}
                <div className="flex gap-3 items-start p-2 bg-red-50 rounded-lg border border-red-100">
                    <div className="bg-red-100 p-2 rounded-lg mt-1">
                        <ShieldAlert className="w-5 h-5 text-red-600" />
                    </div>
                    <div>
                        <h3 className="font-bold text-red-800 text-sm">উত্তর দিক (ঝুঁকিপূর্ণ)</h3>
                        <p className="text-sm text-red-700 leading-relaxed">
                            একমাত্র উন্মুক্ত সমতল ভূমি। সেনাবাহিনী ঢোকার একমাত্র রাস্তা। <span className="font-semibold">সমাধান:</span> এই রাস্তা ব্লক করলেই (পরিখা খনন) মদীনা ১০০% সুরক্ষিত।
                        </p>
                    </div>
                </div>

            </div>
            
            <div className="pt-4 border-t border-gray-100">
                <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Compass className="w-4 h-4" />
                    <span>মাউস দিয়ে ম্যাপটি ঘোরান এবং জুম করুন</span>
                </div>
            </div>
        </div>
      </div>

    </div>
  );
};

export default Overlay;
