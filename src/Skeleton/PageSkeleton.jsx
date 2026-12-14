import React from 'react'
import Skeletoneffecect from './Skeletoneffecect'
import "./skeleton.css"
export function CardSkeleton() {
  return (
    <div className='skeleton-card' aria-hidden="true">
        <div className='skeleton-card-header'>
            <Skeletoneffecect width='48px' height="48px" circle/>
            <div className='skeleton-card-meta'>
                 <Skeletoneffecect width="65%" height="16px" />
                 <Skeletoneffecect width="40%" height="12px" />
            </div>
        </div>
         <Skeletoneffecect height="120px" radius="10px" />
         <Skeletoneffecect height="14px" count={2} gap="8px" />
         <Skeletoneffecect width="120px" height="34px" radius="6px" />
    </div>
  )
}

export function PageSkeleton({cards =3}){
    return(
        <div className='page-skeleton' role="status" airal-label="Loading page content">
            <div className='page-skeleton-hero'>
                <div className='page-skeleton-hero-text'>
                    <Skeletoneffecect width="45%" height="14px" />
                    <Skeletoneffecect width="85%" height="36px" />
                    <Skeletoneffecect height="16px" count={3} gap="10px" />
                    <Skeletoneffecect width="160px" height="42px" radius="8px" />
                </div>
                <Skeletoneffecect height="220px" radius="14px" />
             </div>

      <div className="page-skeleton-grid">
        {Array.from({ length: cards }, (_, index) => (
          <CardSkeleton key={index} />
        ))}
      </div>
    </div>
  )
}

export default PageSkeleton