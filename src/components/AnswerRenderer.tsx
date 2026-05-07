'use client';

import React from 'react';
import ReactMarkdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import remarkGfm from 'remark-gfm';
import CodeBlock from './CodeBlock';

interface AnswerRendererProps {
  answer: string;
}

export default function AnswerRenderer({ answer }: AnswerRendererProps) {
  return (
    <div className="prose prose-lg max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw]}
        components={{
          // Custom code renderer
          code({ node, inline, className, children, ...props }: any) {
            const match = /language-(\w+)/.exec(className || '');
            const codeString = String(children).replace(/\n$/, '');

            // Inline code
            if (inline) {
              return (
                <code
                  className="px-1.5 py-0.5 rounded bg-gray-100 text-gray-800 font-mono text-sm"
                  {...props}
                >
                  {children}
                </code>
              );
            }

            // Block code with syntax highlighting
            return match ? (
              <CodeBlock language={match[1]} code={codeString} />
            ) : (
              <CodeBlock language="text" code={codeString} />
            );
          },

          // Custom link renderer - open in new tab
          a({ node, children, href, ...props }: any) {
            return (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-600 hover:text-primary-700 hover:underline font-medium"
                {...props}
              >
                {children}
              </a>
            );
          },

          // Paragraph styling
          p({ node, children, ...props }: any) {
            return (
              <p className="text-gray-700 leading-relaxed mb-4" {...props}>
                {children}
              </p>
            );
          },

          // Unordered list styling
          ul({ node, children, ...props }: any) {
            return (
              <ul className="list-disc list-outside ml-6 mb-4 space-y-2" {...props}>
                {children}
              </ul>
            );
          },

          // Ordered list styling
          ol({ node, children, ...props }: any) {
            return (
              <ol className="list-decimal list-outside ml-6 mb-4 space-y-2" {...props}>
                {children}
              </ol>
            );
          },

          // List item styling
          li({ node, children, ...props }: any) {
            return (
              <li className="text-gray-700 leading-relaxed" {...props}>
                {children}
              </li>
            );
          },

          // Heading 2 styling
          h2({ node, children, ...props }: any) {
            return (
              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4" {...props}>
                {children}
              </h2>
            );
          },

          // Heading 3 styling
          h3({ node, children, ...props }: any) {
            return (
              <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3" {...props}>
                {children}
              </h3>
            );
          },

          // Bold text styling
          strong({ node, children, ...props }: any) {
            return (
              <strong className="font-bold text-gray-900" {...props}>
                {children}
              </strong>
            );
          },

          // Italic text styling
          em({ node, children, ...props }: any) {
            return (
              <em className="italic text-gray-800" {...props}>
                {children}
              </em>
            );
          },

          // Blockquote styling
          blockquote({ node, children, ...props }: any) {
            return (
              <blockquote
                className="border-l-4 border-primary-400 pl-4 py-2 my-4 bg-primary-50 text-gray-700 italic"
                {...props}
              >
                {children}
              </blockquote>
            );
          },

          // Horizontal rule styling
          hr({ node, ...props }: any) {
            return <hr className="my-8 border-gray-300" {...props} />;
          },

          // Table wrapper with responsive scroll
          table({ node, children, ...props }: any) {
            return (
              <div className="overflow-x-auto my-6 shadow-md rounded-lg border border-gray-200">
                <table className="min-w-full divide-y divide-gray-300 text-sm" {...props}>
                  {children}
                </table>
              </div>
            );
          },

          // Table header styling
          thead({ node, children, ...props }: any) {
            return (
              <thead className="bg-primary-600" {...props}>
                {children}
              </thead>
            );
          },

          // Table body styling with zebra striping
          tbody({ node, children, ...props }: any) {
            return (
              <tbody className="bg-white divide-y divide-gray-200" {...props}>
                {children}
              </tbody>
            );
          },

          // Table row with hover effect
          tr({ node, children, ...props }: any) {
            // Check if this row is in thead or tbody
            const isHeaderRow = node?.position?.start?.line === node?.parent?.position?.start?.line;

            return (
              <tr
                className={!isHeaderRow ? 'hover:bg-blue-50 transition-colors even:bg-gray-50' : ''}
                {...props}
              >
                {children}
              </tr>
            );
          },

          // Table header cell styling
          th({ node, children, ...props }: any) {
            return (
              <th
                className="px-6 py-3 text-left text-xs font-bold text-white uppercase tracking-wider"
                {...props}
              >
                {children}
              </th>
            );
          },

          // Table data cell styling
          td({ node, children, ...props }: any) {
            return (
              <td className="px-6 py-4 text-sm text-gray-900 whitespace-normal" {...props}>
                {children}
              </td>
            );
          },
        }}
      >
        {answer}
      </ReactMarkdown>
    </div>
  );
}
