import React from 'react';

interface ArticleContentProps {
  content: string;
}

export const ArticleContent: React.FC<ArticleContentProps> = ({ content }) => {
  const blocks = content
    .split(/\n\n+/)
    .map((block) => block.trim())
    .filter(Boolean);

  return (
    <div className="article-prose max-w-none">
      {blocks.map((block, index) => {
        if (block.startsWith('## ')) {
          return <h2 key={index}>{block.replace(/^##\s+/, '')}</h2>;
        }
        if (block.startsWith('### ')) {
          return <h3 key={index}>{block.replace(/^###\s+/, '')}</h3>;
        }
        const lines = block.split('\n').map((l) => l.trim());
        const isBulletList = lines.every((l) => l.startsWith('- '));
        if (isBulletList) {
          return (
            <ul key={index}>
              {lines.map((line, li) => (
                <li key={li}>{line.replace(/^-\s+/, '')}</li>
              ))}
            </ul>
          );
        }
        return <p key={index}>{block}</p>;
      })}
    </div>
  );
};
