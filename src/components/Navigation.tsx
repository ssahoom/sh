import React from 'react';

/**
 * @description 랜딩 페이지 상단 내비게이션 바.
 * @returns {React.ReactElement}
 */
const Navigation: React.FC = () => {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 max-w-7xl flex justify-between items-center py-4">
        <div className="text-2xl font-bold text-terracotta-red">SH.</div>
        <div className="space-x-6 hidden md:flex">
          <a href="#features" className="text-gray-600 hover:text-terracotta-red transition">특징</a>
          <a href="#pricing" className="text-gray-600 hover:text-terracotta-red transition">가격</a>
          <a href="#control-panel" className="text-gray-600 hover:text-terracotta-red transition">대시보드</a>
        </div>
        <button className="bg-terracotta-red text-white py-2 px-4 rounded hover:bg-red-700 transition">
          시작하기
        </button>
      </div>
    </nav>
  );
};

export default Navigation;