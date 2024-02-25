import React from 'react';
import Link from 'next/link';
import './style.css'
import { Locale } from '@/i18n.config';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  lang: Locale
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, lang }) => {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <div className="col-lg-12">
      <div className="post-pagination-wrap margin-top-30">
        <ul className="nav pagination post-pagination justify-content-center test-pagination">
          {pages.map((page) => (
            <li key={page} className={currentPage === page ? 'nav-item active' : 'nav-item'}>
              <Link href={`/${lang}/?page=${page}`}>
                {page}
              </Link>
            </li>
          ))}
          <li className="nav-item">
            <Link href={`/${lang}/?page=${currentPage + 1}`} className="next-page" title="Next">
              Next
            </Link>
          </li>
          <li className="nav-item">
            <Link href={`/${lang}/?page=${totalPages}`} className="last-page" title="Last">
              Last
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Pagination;
