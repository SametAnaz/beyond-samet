'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import styles from '@/styles/components/Pagination.module.css';
import ui from '@/styles/components/ui.module.css';

export default function Pagination({ totalItems, itemsPerPage, currentPage, path }) {
  const searchParams = useSearchParams();
  
  // Calculate total pages
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  
  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages = [];
    const maxPagesToShow = 5;
    
    if (totalPages <= maxPagesToShow) {
      // Show all pages if there are 5 or fewer
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Always show first page
      pages.push(1);
      
      // Calculate range around current page
      let startPage = Math.max(2, currentPage - 1);
      let endPage = Math.min(totalPages - 1, currentPage + 1);
      
      // Adjust to always show 3 pages in the middle
      if (startPage === 2) {
        endPage = Math.min(totalPages - 1, startPage + 2);
      } else if (endPage === totalPages - 1) {
        startPage = Math.max(2, endPage - 2);
      }
      
      // Add ellipsis if needed
      if (startPage > 2) {
        pages.push('...');
      }
      
      // Add middle pages
      for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
      }
      
      // Add ellipsis if needed
      if (endPage < totalPages - 1) {
        pages.push('...');
      }
      
      // Always show last page
      pages.push(totalPages);
    }
    
    return pages;
  };
  
  // Function to create URL for page link
  const createPageURL = (pageNum) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', pageNum.toString());
    return `${path}?${params.toString()}`;
  };
  
  return (
    <nav aria-label="Yazı sayfaları" className={`${styles.pagination} ${ui.mono}`}>
      {currentPage > 1 ? (
        <Link href={createPageURL(currentPage - 1)} className={styles.navButton}>
          <span aria-hidden="true">←</span> Önceki
        </Link>
      ) : (
        <span aria-disabled="true" className={`${styles.navButton} ${styles.disabled}`}>
          <span aria-hidden="true">←</span> Önceki
        </span>
      )}

      <div className={styles.pageNumbers}>
        {getPageNumbers().map((page, index) => (
          page === '...' ? (
            <span key={`ellipsis-${index}`} className={styles.ellipsis} aria-hidden="true">…</span>
          ) : (
            <Link
              key={`page-${page}`}
              href={createPageURL(page)}
              aria-current={page === currentPage ? 'page' : undefined}
              className={`${styles.pageLink} ${page === currentPage ? styles.active : ''}`}
            >
              {page}
            </Link>
          )
        ))}
      </div>

      {currentPage < totalPages ? (
        <Link href={createPageURL(currentPage + 1)} className={styles.navButton}>
          Sonraki <span aria-hidden="true">→</span>
        </Link>
      ) : (
        <span aria-disabled="true" className={`${styles.navButton} ${styles.disabled}`}>
          Sonraki <span aria-hidden="true">→</span>
        </span>
      )}
    </nav>
  );
}
