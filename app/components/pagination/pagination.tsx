import React from 'react';
import Link from 'next/link';
import './style.css'

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  buttons: any
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, buttons }) => {
  const generatePageNumbers = () => {
    const pages = [];
    
    if (totalPages <= 7) {
      // Show all pages if total is 7 or less
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Always add first page
      pages.push(1);
      
      if (currentPage > 3) {
        pages.push('...');
      }
      
      // Add pages around current page
      for (let i = Math.max(2, currentPage - 1); i <= Math.min(currentPage + 1, totalPages - 1); i++) {
        pages.push(i);
      }
      
      if (currentPage < totalPages - 2) {
        pages.push('...');
      }
      
      // Always add last page
      if (totalPages > 1) {
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  return (
    <div className="col-lg-12">
      <div className="post-pagination-wrap margin-top-30" 
           style={{ display: totalPages > 1 ? "block" : "none" }}>
        <ul className="nav d-flex pagination post-pagination justify-content-center">
          {/* First Page */}
          {currentPage > 1 && (
            <li className="nav-item">
              <Link href={`?page=1`} className="first-page">
                {buttons.first}
              </Link>
            </li>
          )}
          
          {/* Previous Page */}
          {currentPage > 1 && (
            <li className="nav-item">
              <Link href={`?page=${currentPage - 1}`} className="prev-page">
                {buttons.before}
              </Link>
            </li>
          )}
          
          {/* Page Numbers */}
          {generatePageNumbers().map((page, index) => (
            <li key={index} className="nav-item">
              {page === '...' ? (
                <span className="page-dots">...</span>
              ) : (
                <Link 
                  href={`?page=${page}`} 
                  className={currentPage === page ? 'active' : ''}
                >
                  {page}
                </Link>
              )}
            </li>
          ))}
          
          {/* Next Page */}
          {currentPage < totalPages && (
            <li className="nav-item">
              <Link href={`?page=${currentPage + 1}`} className="next-page">
                {buttons.next}
              </Link>
            </li>
          )}
          
          {/* Last Page */}
          {currentPage < totalPages && (
            <li className="nav-item">
              <Link href={`?page=${totalPages}`} className="last-page">
                {buttons.last}
              </Link>
            </li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default Pagination;