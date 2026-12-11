'use client';

// Yazı düzenleyicinin Markdown araç çubuğu: telefonda tek satır, yatay kaydırılır.
export default function MarkdownToolbar({ wrapSelection, prefixLines, insertBlock, insertLink, insertTable, onImage }) {
  const buttons = [
    { glyph: <strong>B</strong>, label: 'Kalın metin (Ctrl/Cmd + B)', run: () => wrapSelection('**', '**') },
    { glyph: <em>I</em>, label: 'İtalik metin (Ctrl/Cmd + I)', run: () => wrapSelection('*', '*') },
    { glyph: <s>S</s>, label: 'Üstü çizili metin', run: () => wrapSelection('~~', '~~') },
    { glyph: 'H1', label: 'Başlık 1', run: () => prefixLines('# ') },
    { glyph: 'H2', label: 'Başlık 2', run: () => prefixLines('## ') },
    { glyph: 'H3', label: 'Başlık 3', run: () => prefixLines('### ') },
    { glyph: '“”', label: 'Alıntı', run: () => prefixLines('> ') },
    { glyph: '•', label: 'Madde listesi', run: () => prefixLines('- ') },
    { glyph: '1.', label: 'Numaralı liste', run: () => prefixLines('1. ') },
    { glyph: '[ ]', label: 'Görev listesi', run: () => prefixLines('- [ ] ') },
    { glyph: '</>', label: 'Satır içi kod', run: () => wrapSelection('`', '`', 'kod') },
    { glyph: '```', label: 'Kod bloğu', run: () => insertBlock('```\nkod bloğu\n```\n', 9) },
    { glyph: '—', label: 'Ayırıcı çizgi', run: () => insertBlock('\n---\n', 0) },
    { glyph: 'Link', label: 'Bağlantı ekle (Ctrl/Cmd + K)', run: insertLink, word: true },
    { glyph: 'Resim', label: 'Resim ekle', run: onImage, word: true },
    { glyph: 'Tablo', label: 'Tablo ekle', run: insertTable, word: true },
  ];

  return (
    <div className="editor-toolbar" role="toolbar" aria-label="Biçimlendirme" aria-controls="content">
      {buttons.map(({ glyph, label, run, word }) => (
        <button
          key={label}
          type="button"
          onClick={run}
          className={`editor-btn${word ? ' is-word' : ''}`}
          title={label}
          aria-label={label}
        >
          {glyph}
        </button>
      ))}
    </div>
  );
}
