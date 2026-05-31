import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromPastes } from '../redux/pasteSlice';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const [searchTerm, setSearchTerm] = useState('');
  const dispatch = useDispatch();

  const filteredData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function handleDelete(pasteid) {
    dispatch(removeFromPastes(pasteid));
  }

  // FIX: format date nicely
  function formatDate(iso) {
    try {
      return new Date(iso).toLocaleDateString('en-IN', {
        day: 'numeric', month: 'short', year: 'numeric',
        hour: '2-digit', minute: '2-digit',
      });
    } catch {
      return iso;
    }
  }

  return (
    <div style={{
      maxWidth: 820,
      margin: '48px auto',
      padding: '0 24px',
      animation: 'fadeUp 0.4s ease forwards',
    }}>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{
          fontSize: 36,
          fontWeight: 800,
          color: '#f0f0ff',
          letterSpacing: '-1px',
        }}>My Pastes</h1>
        <p style={{ color: '#6b6b80', marginTop: 6, fontSize: 15 }}>
          {pastes.length} paste{pastes.length !== 1 ? 's' : ''} saved locally
        </p>
      </div>

      {/* Search */}
      <div style={{ position: 'relative', marginBottom: 28 }}>
        <span style={{
          position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)',
          color: '#6b6b80', fontSize: 16,
        }}>🔍</span>
        <input
          type="search"
          placeholder="Search pastes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: '100%',
            padding: '13px 18px 13px 44px',
            borderRadius: 10,
            border: '1px solid #2a2a38',
            background: '#111118',
            color: '#f0f0ff',
            fontFamily: "'Syne', sans-serif",
            fontSize: 15,
            outline: 'none',
          }}
        />
      </div>

      {/* Empty state */}
      {filteredData.length === 0 && (
        <div style={{
          textAlign: 'center',
          padding: '64px 24px',
          background: '#111118',
          border: '1px dashed #2a2a38',
          borderRadius: 16,
          color: '#6b6b80',
        }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>📭</div>
          <p style={{ fontWeight: 600, fontSize: 16, color: '#8888a0' }}>
            {searchTerm ? 'No pastes match your search' : 'No pastes yet'}
          </p>
          <p style={{ fontSize: 14, marginTop: 6 }}>
            {searchTerm ? 'Try a different keyword' : 'Go create your first paste!'}
          </p>
        </div>
      )}

      {/* Paste list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {filteredData.map((paste, i) => (
          <div
            key={paste._id}
            style={{
              background: '#111118',
              border: '1px solid #2a2a38',
              borderRadius: 14,
              padding: 20,
              transition: 'border-color 0.2s, box-shadow 0.2s',
              animation: `fadeUp 0.3s ease ${i * 0.05}s both`,
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'rgba(124,110,245,0.4)';
              e.currentTarget.style.boxShadow = '0 4px 24px rgba(124,110,245,0.08)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = '#2a2a38';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            {/* Top row */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
              <h2 style={{
                color: '#f0f0ff',
                fontSize: 17,
                fontWeight: 700,
                letterSpacing: '-0.3px',
              }}>{paste.title}</h2>
              <span style={{
                fontSize: 11,
                color: '#6b6b80',
                background: '#1a1a24',
                padding: '3px 10px',
                borderRadius: 20,
                whiteSpace: 'nowrap',
                marginLeft: 12,
              }}>
                {formatDate(paste.createdAT)}
              </span>
            </div>

            {/* Content preview */}
            <p style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 13,
              color: '#8888a0',
              lineHeight: 1.6,
              marginBottom: 16,
              overflow: 'hidden',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              background: '#0a0a0f',
              padding: '10px 14px',
              borderRadius: 8,
              border: '1px solid #2a2a38',
            }}>
              {paste.content}
            </p>

            {/* Action buttons */}
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {/* Edit */}
              <Link
                to={`/?pasteid=${paste._id}`}
                style={btnStyle('#1a1a24', '#a78bfa')}
              >
                ✏️ Edit
              </Link>

              {/* FIX: View links to correct route /pastes/:id */}
              <Link
                to={`/pastes/${paste._id}`}
                style={btnStyle('#1a1a24', '#7c6ef5')}
              >
                👁 View
              </Link>

              <button
                onClick={() => handleDelete(paste._id)}
                style={btnStyle('#1a1a24', '#f87171')}
              >
                🗑 Delete
              </button>

              <button
                onClick={() => {
                  navigator.clipboard.writeText(paste.content);
                  toast.success("Copied to clipboard!");
                }}
                style={btnStyle('#1a1a24', '#4ade80')}
              >
                📋 Copy
              </button>

              {/* FIX: shareUrl is now correctly defined */}
              <button
                onClick={() => {
                  const shareUrl = `${window.location.origin}/pastes/${paste._id}`;
                  navigator.clipboard.writeText(shareUrl);
                  toast.success("Link copied!");
                }}
                style={btnStyle('#1a1a24', '#60a5fa')}
              >
                🔗 Share
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// Helper for consistent action button styles
function btnStyle(bg, color) {
  return {
    padding: '7px 14px',
    borderRadius: 7,
    border: `1px solid ${color}30`,
    background: bg,
    color: color,
    fontFamily: "'Syne', sans-serif",
    fontWeight: 600,
    fontSize: 13,
    cursor: 'pointer',
    textDecoration: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 5,
    transition: 'background 0.15s',
  };
}

export default Paste
