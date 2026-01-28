'use client';

import Image from 'next/image';

const schoolPartners = [
  { 
    id: 1, 
    name: 'Sri Sri Gyan Mandir', 
    logo: '/school/school1.png',
  },
  
  
];

const SchoolPartners = () => {
  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      <div className="text-center mb-8">
        {/* <h2 className="text-2xl font-bold text-gray-900 mb-2">School Partners</h2>
        <p className="text-gray-600">Elementary and high schools we collaborate with</p> */}
      </div>
      
      <div className="flex flex-wrap justify-center gap-6 md:gap-8">
        {schoolPartners.map((school) => (
          <div key={school.id} className="flex flex-col items-center p-4 hover:bg-gray-50 rounded-lg transition-colors">
            <div className="w-20 h-20 md:w-24 md:h-24 relative mb-3">
              <Image
                src={school.logo}
                alt={school.name}
                fill
                className="object-contain"
              />
            </div>
            <span className="text-sm font-medium text-center text-gray-800 max-w-[120px]">{school.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SchoolPartners;