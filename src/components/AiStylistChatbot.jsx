import React, { useState, useRef, useEffect } from 'react';
import { FaRobot, FaTimes, FaExternalLinkAlt } from 'react-icons/fa';
import './AiStylistChatbot.css';

export default function AiStylistChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Vị trí bong bóng chat có thể kéo thả (Draggable)
  const [hasDragged, setHasDragged] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const isDraggingRef = useRef(false);
  const dragStartRef = useRef({ mouseX: 0, mouseY: 0, posX: 0, posY: 0 });
  const hasMovedRef = useRef(false);

  // Resize listener: cập nhật lại biên khi người dùng đã kéo
  useEffect(() => {
    const handleResize = () => {
      if (hasDragged) {
        setPosition((prev) => ({
          x: Math.max(12, Math.min(window.innerWidth - 70, prev.x)),
          y: Math.max(12, Math.min(window.innerHeight - 70, prev.y)),
        }));
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [hasDragged]);

  // Xử lý kéo thả con trỏ (chuột + cảm ứng trên điện thoại)
  const handlePointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;

    isDraggingRef.current = true;
    hasMovedRef.current = false;
    setIsDragging(false);

    const rect = e.currentTarget.getBoundingClientRect();
    dragStartRef.current = {
      mouseX: e.clientX,
      mouseY: e.clientY,
      posX: rect.left,
      posY: rect.top,
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;

    const deltaX = e.clientX - dragStartRef.current.mouseX;
    const deltaY = e.clientY - dragStartRef.current.mouseY;

    if (Math.abs(deltaX) > 4 || Math.abs(deltaY) > 4) {
      hasMovedRef.current = true;
      setIsDragging(true);
    }

    if (hasMovedRef.current) {
      const BUBBLE_SIZE = 58;
      const newX = Math.max(12, Math.min(window.innerWidth - BUBBLE_SIZE - 12, dragStartRef.current.posX + deltaX));
      const newY = Math.max(12, Math.min(window.innerHeight - BUBBLE_SIZE - 12, dragStartRef.current.posY + deltaY));

      setPosition({ x: newX, y: newY });
      setHasDragged(true);
    }
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
    setIsDragging(false);
    window.removeEventListener('pointermove', handlePointerMove);
    window.removeEventListener('pointerup', handlePointerUp);
  };

  const handleClickTrigger = () => {
    if (!hasMovedRef.current) {
      setIsOpen(true);
    }
  };

  // Tính vị trí mở cửa sổ chat sao cho không bị tràn màn hình
  const getWindowStyle = () => {
    if (!hasDragged) {
      return {};
    }

    const BUBBLE_SIZE = 58;
    const windowWidth = Math.min(420, window.innerWidth - 24);
    const windowHeight = Math.min(620, window.innerHeight - 30);

    let left = position.x + BUBBLE_SIZE - windowWidth;
    if (left < 12) left = 12;
    if (left + windowWidth > window.innerWidth - 12) {
      left = window.innerWidth - windowWidth - 12;
    }

    let top = position.y - windowHeight + BUBBLE_SIZE;
    if (top < 12) {
      top = Math.max(12, Math.min(position.y, window.innerHeight - windowHeight - 12));
    }
    if (top + windowHeight > window.innerHeight - 12) {
      top = window.innerHeight - windowHeight - 12;
    }

    return {
      position: 'fixed',
      left: `${left}px`,
      top: `${top}px`,
      width: `${windowWidth}px`,
      height: `${windowHeight}px`,
    };
  };

  return (
    <div className="ai-stylist-chatbot">
      {/* Nút bấm nổi (Draggable) */}
      {!isOpen ? (
        <button
          type="button"
          className={`ai-stylist-trigger ${isDragging ? 'ai-stylist-trigger--dragging' : ''}`}
          style={hasDragged ? { left: `${position.x}px`, top: `${position.y}px`, bottom: 'auto', right: 'auto' } : {}}
          onPointerDown={handlePointerDown}
          onClick={handleClickTrigger}
          aria-label="Mở Aureus AI Stylist Chatbot"
          title="Tư vấn phong cách & chọn size cùng Aureus AI Stylist"
        >
          <div className="ai-stylist-trigger__icon">
            <FaRobot />
          </div>
          <span className="ai-stylist-trigger__badge" />
        </button>
      ) : (
        <div className="ai-stylist-window" style={getWindowStyle()}>
          {/* Header */}
          <div className="ai-stylist-header">
            <div className="ai-stylist-header__info">
              <div className="ai-stylist-avatar">
                <FaRobot />
              </div>
              <div className="ai-stylist-header__text">
                <h4>Aureus AI Stylist</h4>
                <div className="ai-stylist-header__status">
                  <span className="ai-stylist-status-dot" />
                  <span>Trợ lý thời trang Aureus (Dify AI)</span>
                </div>
              </div>
            </div>
            <div className="ai-stylist-header__actions">
              <a
                href="https://udify.app/chatbot/BfI4YMH8o7ZyVfCt"
                target="_blank"
                rel="noopener noreferrer"
                className="ai-stylist-header-btn"
                title="Mở toàn màn hình trong tab mới"
                aria-label="Mở toàn màn hình"
              >
                <FaExternalLinkAlt />
              </a>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="ai-stylist-close-btn"
                aria-label="Đóng chat"
                title="Đóng chat"
              >
                <FaTimes />
              </button>
            </div>
          </div>

          {/* Dify Chatbot Iframe Container */}
          <div className="ai-stylist-iframe-wrapper">
            {isLoading && (
              <div className="ai-stylist-loading-overlay">
                <div className="ai-stylist-spinner" />
                <p>Đang kết nối Aureus AI Stylist...</p>
              </div>
            )}
            <iframe
              src="https://udify.app/chatbot/BfI4YMH8o7ZyVfCt"
              title="Aureus AI Stylist Chatbot"
              className="ai-stylist-iframe"
              frameBorder="0"
              allow="microphone;clipboard-write"
              onLoad={() => setIsLoading(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
