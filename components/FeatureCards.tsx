import React from 'react';

export const FeatureCards = () => {
  return (
    <section className="bg-beige pb-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
          
          {/* Corporate Profile Card */}
          <div className="relative group cursor-pointer md:-mt-20">
             <div className="overflow-hidden rounded-xl shadow-lg relative h-64 md:h-80 w-full">
                <img 
                  src="https://picsum.photos/id/1015/800/600" 
                  alt="Meeting room" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors"></div>
             </div>
             <div className="absolute bottom-4 right-4 bg-white py-2 px-6 rounded shadow-sm text-sm text-gray-600 font-medium group-hover:bg-primary group-hover:text-white transition-colors">
                法人概要
             </div>
          </div>

          {/* Recruit Card */}
          <div className="relative group cursor-pointer mt-0 md:mt-20">
             <div className="overflow-hidden rounded-xl shadow-lg relative h-64 md:h-80 w-full">
                <img 
                  src="https://picsum.photos/id/1059/800/600" 
                  alt="Team hands" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                 <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors"></div>
             </div>
             <div className="absolute bottom-4 right-4 bg-white py-2 px-6 rounded shadow-sm text-sm text-gray-600 font-medium group-hover:bg-accent group-hover:text-white transition-colors">
                採用情報
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};