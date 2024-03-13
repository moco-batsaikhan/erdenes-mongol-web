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
            <button className='closeButton' onClick={handleClose}>x</button>
            <div className="row">
                <div className='col-6 modalImage'>
                    <img className='img-modal' src={item.image} width="240"
                height="245"
                alt="team-img"/>
                </div>
                <div className='modalContent col-6'>
                    <h3 className='m-2 text-center modal-title'>{page["about-team"].experience}</h3>
                    <div className="team-exp-text m-4" dangerouslySetInnerHTML={{ __html: item.experience }} />
                </div>
            </div>
        </div>
        
    
  );
};

export default Modal;
