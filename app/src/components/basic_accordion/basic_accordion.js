import React, { useState } from 'react';

const Accordion = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div>
      <button onClick={toggleAccordion}>
        {isOpen ? 'Hide Content' : 'Show Content'}
      </button>
      {isOpen && (
        <div>
          <p>This is the content of the accordion.</p>
        </div>
      )}
    </div>
  );
};

export default Accordion;
