import React from 'react'

const ScrollToTop = () => {
  return (
    <>
      <style>{`
        .scroll-top-btn {
          position: fixed;
          bottom: 32px;
          right: 32px;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: #2563eb;
          color: #ffffff;
          font-size: 20px;
          border: none;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.4);
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
        }
        .scroll-top-btn:hover {
          background: #1d4ed8;
          transform: translateY(-2px);
        }
      `}</style>

      <button
        className="scroll-top-btn"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        title="Back to top"
      >
        ↑
      </button>
    </>
  )
}

export default ScrollToTop