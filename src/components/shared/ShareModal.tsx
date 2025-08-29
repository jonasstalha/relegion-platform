import { Dialog } from '@headlessui/react';
import { FaTwitter, FaFacebook, FaWhatsapp, FaCopy } from 'react-icons/fa';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  content: {
    text: string;
    source: string;
    shareText: string;
    url: string;
  };
}

export const ShareModal = ({ isOpen, onClose, content }: ShareModalProps) => {
  const handleShare = async (platform: 'twitter' | 'facebook' | 'whatsapp') => {
    const text = encodeURIComponent(content.shareText);
    const url = encodeURIComponent(content.url);
    
    const shareUrls = {
      twitter: `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${text}`,
      whatsapp: `https://wa.me/?text=${text}%20${url}`
    };
    
    window.open(shareUrls[platform], '_blank');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${content.shareText}\n${content.url}`);
      alert('Copied to clipboard!');
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
      
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-sm w-full">
          <Dialog.Title className="text-lg font-medium mb-4">
            Share Hadith
          </Dialog.Title>
          
          <div className="space-y-4">
            <div className="text-sm text-gray-600 dark:text-gray-300">
              {content.text}
              <div className="mt-2 text-xs italic">
                Source: {content.source}
              </div>
            </div>
            
            <div className="flex justify-center space-x-4">
              <button
                onClick={() => handleShare('twitter')}
                className="p-2 rounded-full bg-blue-400 text-white hover:bg-blue-500"
              >
                <FaTwitter />
              </button>
              <button
                onClick={() => handleShare('facebook')}
                className="p-2 rounded-full bg-blue-600 text-white hover:bg-blue-700"
              >
                <FaFacebook />
              </button>
              <button
                onClick={() => handleShare('whatsapp')}
                className="p-2 rounded-full bg-green-500 text-white hover:bg-green-600"
              >
                <FaWhatsapp />
              </button>
              <button
                onClick={handleCopy}
                className="p-2 rounded-full bg-gray-500 text-white hover:bg-gray-600"
              >
                <FaCopy />
              </button>
            </div>
          </div>
          
          <button
            onClick={onClose}
            className="mt-4 w-full py-2 px-4 bg-gray-200 dark:bg-gray-700 rounded hover:bg-gray-300 dark:hover:bg-gray-600"
          >
            Close
          </button>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}; 