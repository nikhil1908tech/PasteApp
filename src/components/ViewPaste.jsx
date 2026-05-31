import React from 'react'
import { useSelector } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const ViewPaste = () => {
  const { id } = useParams();
  const allPastes = useSelector((state) => state.paste.pastes);

  // FIX: proper find (not filter()[0]), with null guard below
  const paste = allPastes.find((p) => p._id === id);

  // FIX: null guard — if paste not found, show error state
  if (!paste) {
    return (
      <div style={{
        maxWidth: 820,
        margin: '80px auto',
        padding: '0 24px',
        textAlign: 'center',
        animation: 'fadeUp 0.4s ease forwards',
      }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
        <h2 style={{ color: '#f0f0ff', fontSize: 24, fontWeight: 800, marginBottom: 8 }}>
          Paste Not Found
        </h2>
        <p style={{ color: '#6b6b80', marginBottom: 28 }}>
          This paste may have been deleted or the ID is incorrect.
        </p>
        <Link to="/pastes" style={{
          padding: '12px 28px',
          borderRadius: 10,
          background: 'linear-gradient(135deg, #7c6ef5, #a78bfa)',
          color: '#fff',
          textDecoration: 'none',
          fontFamily: "'Syne', sans-serif",
          fontWeight: 700,
          fontSize: 15,
        }}>
          ← Back to Pastes
        </Link>
      </div>
    );
  }

  function formatDate(iso) {
    try {
      return new Date(iso).toLocaleDateString('en-IN', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
        hour: '2-digit', minute: '2-digit',
      });
    } catch { return iso; }
  }

  return (
    <div style={{
      maxWidth: 820,
      margin: '48px auto',
      padding: '0 24px',
      animation: 'fadeUp 0.4s ease forwards',
    }}>
      {/* Back link */}
      <Link to="/pastes" style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        color: '#6b6b80',
        textDecoration: 'none',
        fontFamily: "'Syne', sans-serif",
        fontSize: 14,
        fontWeight: 600,
        marginBottom: 28,
        transition: 'color 0.2s',
      }}
        onMouseEnter={e => e.currentTarget.style.color = '#a78bfa'}
        onMouseLeave={e => e.currentTarget.style.color = '#6b6b80'}
      >
        ← All Pastes
      </Link>

      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          padding: '4px 12px',
          borderRadius: 20,
          background: 'rgba(124,110,245,0.1)',
          border: '1px solid rgba(124,110,245,0.3)',
          marginBottom: 14,
        }}>
          <span style={{ fontSize: 11, color: '#a78bfa', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase' }}>
            👁 View Mode
          </span>
        </div>

        <h1 style={{
          fontSize: 34,
          fontWeight: 800,
          color: '#f0f0ff',
          letterSpacing: '-1px',
          lineHeight: 1.1,
          marginBottom: 8,
        }}>
          {paste.title}
        </h1>
        <p style={{ color: '#6b6b80', fontSize: 13 }}>
          Created {formatDate(paste.createdAT)}
        </p>
      </div>

      {/* Content card */}
      <div style={{
        background: '#111118',
        border: '1px solid #2a2a38',
        borderRadius: 16,
        overflow: 'hidden',
        boxShadow: '0 8px 40px rgba(0,0,0,0.4)',
      }}>
        {/* Card top bar */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 20px',
          borderBottom: '1px solid #2a2a38',
          background: '#0a0a0f',
        }}>
          {/* Fake traffic lights */}
          <div style={{ display: 'flex', gap: 7 }}>
            {['#f87171', '#fbbf24', '#4ade80'].map((c, i) => (
              <div key={i} style={{ width: 12, height: 12, borderRadius: '50%', background: c, opacity: 0.7 }} />
            ))}
          </div>
          <span style={{ color: '#6b6b80', fontSize: 12, fontFamily: "'JetBrains Mono', monospace" }}>
            read-only
          </span>
          {/* Copy button */}
          <button
            onClick={() => {
              navigator.clipboard.writeText(paste.content);
              toast.success("Copied!");
            }}
            style={{
              padding: '5px 14px',
              borderRadius: 6,
              border: '1px solid #2a2a38',
              background: 'transparent',
              color: '#a78bfa',
              fontFamily: "'Syne', sans-serif",
              fontWeight: 600,
              fontSize: 12,
              cursor: 'pointer',
            }}
          >
            📋 Copy
          </button>
        </div>

        {/* Textarea — FIX: removed broken setTitle/setValue calls */}
        <textarea
          value={paste.content}
          disabled
          readOnly
          rows={20}
          style={{
            width: '100%',
            padding: '20px 24px',
            background: '#111118',
            color: '#c8c8d8',
            border: 'none',
            outline: 'none',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 14,
            lineHeight: 1.75,
            resize: 'vertical',
            cursor: 'default',
          }}
        />
      </div>

      {/* Action row */}
      <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
        <Link
          to={`/?pasteid=${paste._id}`}
          style={{
            padding: '11px 24px',
            borderRadius: 10,
            background: 'linear-gradient(135deg, #7c6ef5, #a78bfa)',
            color: '#fff',
            textDecoration: 'none',
            fontFamily: "'Syne', sans-serif",
            fontWeight: 700,
            fontSize: 14,
          }}
        >
          ✏️ Edit Paste
        </Link>
        <button
          onClick={() => {
            const shareUrl = `${window.location.origin}/pastes/${paste._id}`;
            navigator.clipboard.writeText(shareUrl);
            toast.success("Link copied!");
          }}
          style={{
            padding: '11px 24px',
            borderRadius: 10,
            background: 'transparent',
            border: '1px solid #2a2a38',
            color: '#a78bfa',
            fontFamily: "'Syne', sans-serif",
            fontWeight: 700,
            fontSize: 14,
            cursor: 'pointer',
          }}
        >
          🔗 Share Link
        </button>
      </div>
    </div>
  )
}

export default ViewPaste
