"use client";
import React, { useState } from 'react';

interface ModalProps {
  onClose: () => void;
  item: any;
  page: any;
}

const Modal: React.FC<ModalProps> = ({ onClose, item, page }) => {
  const [isOpen, setIsOpen] = useState(true);

  const handleClose = () => {
    setIsOpen(false);
    onClose();
  };

  return (
        <div className='modal-container'>
          <div>
            <div className='fixed top-0 left-0 w-full h-full bg-gray-300 justify-center items-center'>
              <div className='max-w-[460px] bg-white shadow-lg py-2 rounded-md'>
                {/* <div className='modalImage'>
                    <img className='img-modal' src={item.image} 
                    alt="team-img"/>
                </div> */}
                  
                  <div className='text-center modalName'>{item.name}</div>
                  <div className='modalDivision'>{item.division}</div>
                  <h5 className='m-2 text-center modal-title'>{page["about-team"].experience}</h5>
                  <div className="team-exp-text mx-4 my-2" dangerouslySetInnerHTML={{ __html: item.experience }} />
              </div>
              
            </div>
          </div>
          <div className='border-t border-gray-300 flex justify-between items-center px-4 pt-2'>
            <button className='closeButton' onClick={handleClose}>x</button>
          </div>
        </div>
        
    
  );
};


export default Modal;

