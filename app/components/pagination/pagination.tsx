import React from 'react';
import Link from 'next/link';
import './style.css'

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  buttons: any
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, buttons }) => {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  const nextPage = Number(currentPage) + 1;

  return (
    <div className="col-lg-12">
      <div className="post-pagination-wrap margin-top-30" style={currentPage==totalPages?{display:"none"}:{display:"block"}}>
        <ul className="nav d-flex pagination post-pagination justify-content-center test-pagination" >
          {pages.map((page) => (
            <li key={page} className={currentPage == page ? 'nav-item active' : 'nav-item'}>
              <Link href={`?page=${page}`}>
                {page}
              </Link>
            </li>
          ))}
          <li className="nav-item">
            <Link href={`?page=${nextPage}`} style={{ pointerEvents: totalPages < nextPage ? 'none' : undefined }} className={"next-page"} title="Next">
              {buttons.next}
            </Link>
          </li>
          <li className="nav-item">
            <Link href={`?page=${totalPages}`} className="last-page" title="Last">
              {buttons.last}
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Pagination;
