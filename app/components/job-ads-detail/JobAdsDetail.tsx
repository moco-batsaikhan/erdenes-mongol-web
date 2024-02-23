import React from 'react';
import Link from 'next/link';
import './style.css'

interface PaginationProps {
  currentPage: number;
  totalPages: number;
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages }) => {

  return (
    <div className="col-lg-12">
      
    </div>
  );
};

export default Pagination;
