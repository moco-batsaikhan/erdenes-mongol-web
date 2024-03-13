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
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, index) => index + 1);
    } else if(currentPage == 1){
      return [ currentPage, parseInt(currentPage + '') + 1, '...' ,totalPages];
    } else if(currentPage == totalPages){
      return [ 1, '...' , parseInt(currentPage + '') - 1, currentPage];
    } else if(currentPage == totalPages - 1){
      return [ 1, '...', currentPage - 1 , currentPage, totalPages];
    }else if(currentPage == 2){
      return [ 1, currentPage, currentPage + 1 , '...' , totalPages];
    }else {
      return [1, '...', currentPage - 1, currentPage, parseInt(currentPage + '') + 1, '...' ,totalPages];
    }
  };


  const nextPage = Number(currentPage) + 1;
  const beforePage = Number(currentPage) -1;

  return (
    <div className="col-lg-12">
      <div className="post-pagination-wrap margin-top-30" style={totalPages<1?{display:"none"}:{display:"block"}}>
        <ul className="nav d-flex pagination post-pagination justify-content-center test-pagination" >
          <li className="nav-item">
            <Link href={`?page=${beforePage}`} style={currentPage == 1 ? {display: "none"} : {}} className={"next-page"} title="Next">
              {buttons.before}
            </Link>
          </li>
          {/* {pages.map((page) => (
            <li key={page} className={currentPage == page ? 'nav-item active' : 'nav-item'}>
              <Link href={`?page=${page}`}>
                {page}
              </Link>
            </li>
          ))} */}

          {generatePageNumbers().map((page, index) => (
            <li key={index} className="nav-item">
              {page === '...' ? (
                <span className="page-dots">...</span>
              ) : (
                <Link href={`?page=${page}`} className={currentPage === page ? 'active' : ''}>
                  {page}
                </Link>
              )}
            </li>
          ))}

          <li className="nav-item">
            <Link href={`?page=${nextPage}`} style={totalPages == currentPage ?{ display: "none" }: {}} className={"next-page"} title="Next">
              {buttons.next}
            </Link>
          </li>
          <li className="nav-item">
            <Link href={`?page=${totalPages}`} style={totalPages == currentPage ?{ display: "none" }: {}}  className="last-page" title="Last">
              {buttons.last}
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Pagination;
