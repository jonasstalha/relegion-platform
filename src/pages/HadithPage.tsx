import React, { useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { BookText, Download } from 'lucide-react';
import ReactGA from 'react-ga';
import sahihBukhariCover from '../assets/sahihBukhariCover.jpg';
import sahihMuslimCover from '../assets/sahihMuslimCover.jpg';
import sahihBukhariPdf from '../assets/sahihBukhariPdf.pdf';
import sahihMuslimPdf from '../assets/sahihMuslimPdf.pdf';

interface Book {
  id: number;
  title: string;
  author: string;
  language: string;
  pdfUrl: string;
  coverImage: string;
  description: string;
}

const HadithPage = () => {
  useEffect(() => {
    ReactGA.pageview(window.location.pathname);
  }, []);

  const books: Book[] = [
    {
      id: 1,
      title: 'Sahih Al-Bukhari',
      author: 'Imam Muhammad al-Bukhari',
      language: 'Arabic/English',
      pdfUrl: sahihBukhariPdf,
      coverImage: sahihBukhariCover,
      description: 'The most authentic collection of Hadith, compiled by Imam Bukhari (رحمه الله). Contains over 7,500 Hadiths.'
    },
    {
      id: 2,
      title: 'Sahih Muslim',
      author: 'Imam Muslim ibn al-Hajjaj',
      language: 'Arabic/English',
      pdfUrl: sahihMuslimPdf,
      coverImage: sahihMuslimCover,
      description: 'One of the most authentic collections of Hadith, compiled by Imam Muslim (رحمه الله). Contains over 7,000 Hadiths.'
    }
  ];

  const handleDownload = (pdfUrl: string, title: string) => {
    window.open(pdfUrl, '_blank');
  };

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
        Most Authentic Hadith Collections
      </h1>
      
      <p className="text-gray-600 dark:text-gray-300 max-w-3xl">
        Download the complete collections of Sahih Bukhari and Sahih Muslim, the two most authentic books of Hadith in Islamic literature.
      </p>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:max-w-5xl">
        {books.map((book) => (
          <Card key={book.id} className="overflow-hidden">
            <div className="aspect-[4/3] w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
              <img
                src={book.coverImage}
                alt={book.title}
                className="h-full w-full object-contain transition-transform duration-200 hover:scale-105"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'https://placehold.co/400x300/emerald/white/png?text=Book+Cover';
                }}
              />
            </div>
            <CardHeader>
              <CardTitle className="flex items-center text-xl">
                <BookText className="mr-2 h-6 w-6 text-emerald-600" />
                {book.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    Author
                  </p>
                  <p className="text-gray-900 dark:text-gray-100">
                    {book.author}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    Language
                  </p>
                  <p className="text-gray-900 dark:text-gray-100">
                    {book.language}
                  </p>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {book.description}
                </p>
                <button
                  onClick={() => handleDownload(book.pdfUrl, book.title)}
                  className="flex w-full items-center justify-center gap-2 rounded-md bg-emerald-600 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 dark:hover:bg-emerald-600"
                >
                  <Download className="h-4 w-4" />
                  Download PDF
                </button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default HadithPage;