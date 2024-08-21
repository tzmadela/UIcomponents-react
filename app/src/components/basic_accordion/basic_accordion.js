import React, { useState } from 'react';

const BasicAccordion = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = index => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div>
      <div>
        <button onClick={() => toggleAccordion(0)}>
          {openIndex === 0 ? 'Hide Section 1' : 'Show Section 1'}
        </button>
        {openIndex === 0 && <p>This is the content for section 1.</p>}
      </div>

      <div>
        <button onClick={() => toggleAccordion(1)}>
          {openIndex === 1 ? 'Hide Section 2' : 'Show Section 2'}
        </button>
        {openIndex === 1 && <p>This is the content for section 2.</p>}
      </div>

      <div>
        <button onClick={() => toggleAccordion(2)}>
          {openIndex === 2 ? 'Hide Section 3' : 'Show Section 3'}
        </button>
        {openIndex === 2 && <p>This is the content for section 3.</p>}
      </div>
    </div>
  );
};

export default BasicAccordion;
