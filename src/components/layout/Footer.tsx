import { Github, Linkedin, Mail, Twitter, Instagram, Facebook } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 h-22">
      <div className="mx-auto max-w-7xl px-4 py-7 md:flex md:items-center md:justify-between">
        <div className="flex justify-center space-x-6 md:order-2">
          <a
            href="https://github.com/jonasstalha"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
          >
            <Github className="h-6 w-6" />
          </a>
          <a
            href="https://linkedin.com/in/youness-talha"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
          >
            <Linkedin className="h-6 w-6" />
          </a>
          <a
            href="mailto:youness.lerning2004@example.com"
            className="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
          >
            <Mail className="h-6 w-6" />
          </a>
          <a
            href="https://x.com/ZoroYt33831?t=OFaabni68siz7UOZ2HsptQ&s=09"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
          >
            <Twitter className="h-6 w-6" />
          </a>
          <a
            href="https://www.instagram.com/dino_ta7la/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
          >
            <Instagram className="h-6 w-6" />
          </a>
          <a
            href="https://web.facebook.com/yns.tal7a/?_rdc=1&_rdr#"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
          >
            <Facebook className="h-6 w-6" />
          </a>
        </div>
        <div className="mt-4 md:order-1 md:mt-0">
          <p className="text-center text-sm text-gray-500 dark:text-gray-400">
            © {new Date().getFullYear()} islamistique. Built with ❤️ by {' '}
            <a
              href="https://younesstalha.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-600 hover:text-emerald-500 dark:text-emerald-500 dark:hover:text-emerald-400"
            >
               YOUNESS TALHA
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 