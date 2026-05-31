import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { addToPastes, updateToPastes } from '../redux/pasteSlice';

const inputStyle = {
  width: '100%',
  padding: '14px 18px',
  borderRadius: 10,
  border: '1px solid #2a2a38',
  background: '#111118',
  color: '#f0f0ff',
  fontFamily: "'Syne', sans-serif",
  fontSize: 15,
  outline: 'none',
  transition: 'border-color 0.2s, box-shadow 0.2s',
}

const Home = () => {
  const [title, setTitle] = useState('');
  const [value, setValue] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const [focused, setFocused] = useState(null);
  const pasteid = searchParams.get("pasteid");
  const dispatch = useDispatch();
  const allPastes = useSelector((state) => state.paste.pastes);

  useEffect(() => {
    if (pasteid) {
      const paste = allPastes.find((p) => p._id === pasteid);
      if (paste) {
        setTitle(paste.title);
        setValue(paste.content);
      }
    } else {
      setTitle('');
      setValue('');
    }
  }, [pasteid, allPastes]);

  function createPaste() {
    if (!title.trim() || !value.trim()) return;
    const paste = {
      title,
      content: value,
      _id: pasteid || Date.now().toString(36),
      createdAT: new Date().toISOString(),
    };
    if (pasteid) {
      dispatch(updateToPastes(paste));
    } else {
      dispatch(addToPastes(paste));
    }
    setTitle('');
    setValue('');
    setSearchParams({});
  }

  const isEditing = Boolean(pasteid);

  return (
    <div style={{
      maxWidth: 820,
      margin: '48px auto',
      padding: '0 24px',
      animation: 'fadeUp 0.4s ease forwards',
    }}>
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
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
          <span style={{ fontSize: 12, color: '#a78bfa', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase' }}>
            {isEditing ? '✏️ Editing Paste' : '✨ New Paste'}
          </span>
        </div>
        <h1 style={{
          fontSize: 36,
          fontWeight: 800,
          color: 'black',
          letterSpacing: '-1px',
          lineHeight: 1.1,
        }}>
          {isEditing ? 'Update your paste' : 'Create a new paste'}
        </h1>
        <p style={{ color: '#6b6b80', marginTop: 8, fontSize: 15 }}>
          {isEditing ? 'Make your changes below and save.' : 'Jot it down. Save it. Share it.'}
        </p>
      </div>

      {/* Card */}
      <div style={{
        background: '#111118',
        border: '1px solid #2a2a38',
        borderRadius: 16,
        padding: 28,
        boxShadow: '0 8px 40px rgba(0,0,0,0.4)',
      }}>
        {/* Title + Button row */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
          <input
            type="text"
            placeholder="Paste title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onFocus={() => setFocused('title')}
            onBlur={() => setFocused(null)}
            style={{
              ...inputStyle,
              flex: 1,
              borderColor: focused === 'title' ? '#7c6ef5' : '#2a2a38',
              boxShadow: focused === 'title' ? '0 0 0 3px rgba(124,110,245,0.15)' : 'none',
            }}
          />
          <button
            onClick={createPaste}
            disabled={!title.trim() || !value.trim()}
            style={{
              padding: '14px 28px',
              borderRadius: 10,
              border: 'none',
              background: (!title.trim() || !value.trim())
                ? '#2a2a38'
                : 'linear-gradient(135deg, #7c6ef5, #a78bfa)',
              color: (!title.trim() || !value.trim()) ? '#6b6b80' : '#fff',
              fontFamily: "'Syne', sans-serif",
              fontWeight: 700,
              fontSize: 14,
              cursor: (!title.trim() || !value.trim()) ? 'not-allowed' : 'pointer',
              whiteSpace: 'nowrap',
              transition: 'all 0.2s',
              letterSpacing: '0.3px',
            }}
          >
            {isEditing ? '↑ Update' : '+ Create'}
          </button>
        </div>

        {/* Label */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          marginBottom: 8,
        }}>
          <span style={{ fontSize: 12, color: '#6b6b80', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>
            Content
          </span>
          <div style={{ flex: 1, height: 1, background: '#2a2a38' }} />
          <span style={{ fontSize: 12, color: '#6b6b80' }}>{value.length} chars</span>
        </div>

        {/* Textarea */}
        <textarea
          value={value}
          placeholder="Paste your content here..."
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused('content')}
          onBlur={() => setFocused(null)}
          rows={18}
          style={{
            ...inputStyle,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 14,
            lineHeight: 1.7,
            resize: 'vertical',
            borderColor: focused === 'content' ? '#7c6ef5' : '#2a2a38',
            boxShadow: focused === 'content' ? '0 0 0 3px rgba(124,110,245,0.15)' : 'none',
          }}
        />
      </div>
    </div>
  )
}

export default Home
