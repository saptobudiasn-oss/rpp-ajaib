import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';

interface RPMOutputProps {
  output: string;
  isLoading: boolean;
}

const LoadingSkeleton: React.FC = () => (
  <div className="space-y-4 animate-pulse">
    <div className="h-8 bg-gray-200 rounded w-1/4"></div>
    <div className="h-4 bg-gray-200 rounded w-full"></div>
    <div className="h-4 bg-gray-200 rounded w-5/6"></div>
    <div className="h-8 bg-gray-200 rounded w-1/3 mt-6"></div>
    <div className="h-4 bg-gray-200 rounded w-full"></div>
    <div className="h-4 bg-gray-200 rounded w-full"></div>
    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
  </div>
);

const RPMOutput: React.FC<RPMOutputProps> = ({ output, isLoading }) => {
    
  const handlePrint = () => {
    window.print();
  };

  if (isLoading) {
    return (
      <div className="mt-8 p-8 bg-white rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-teal-800 mb-6">Rencana Pembelajaran Sedang Dibuat...</h2>
        <LoadingSkeleton />
      </div>
    );
  }

  if (!output) {
    return (
      <div className="mt-8 text-center p-12 bg-white rounded-2xl shadow-lg border-2 border-dashed border-gray-300 no-print">
        <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <h3 className="mt-2 text-lg font-medium text-gray-900">Hasil Rencana Pembelajaran Akan Tampil di Sini</h3>
        <p className="mt-1 text-sm text-gray-500">
          Isi formulir di atas dan klik "Buat Rencana Pembelajaran" untuk memulai.
        </p>
      </div>
    );
  }

  return (
    <div id="rpm-output-content" className="mt-8 bg-white rounded-2xl shadow-lg printable-area">
      <div className="p-8">
        <div className="flex justify-between items-center mb-6 no-print">
            <h2 className="text-2xl font-bold text-teal-800">Hasil Rencana Pembelajaran</h2>
            <button
            onClick={handlePrint}
            className="px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500"
            >
            Cetak
            </button>
        </div>
        <div className="rpm-content">
          <ReactMarkdown 
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeRaw]}
          >
            {output}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  );
};

export default RPMOutput;
