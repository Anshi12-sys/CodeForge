import React from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeHighlight from 'rehype-highlight'
import 'highlight.js/styles/atom-one-dark.css' // We can use atom-one-dark or vs2015
import { useTheme } from '../context/ThemeContext'

export default function MarkdownRenderer({ content }) {
  const { isDark } = useTheme()

  return (
    <div className={`prose prose-sm md:prose-base max-w-none ${isDark ? 'prose-invert' : ''}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={{
          code({ node, inline, className, children, ...props }) {
            const match = /language-(\w+)/.exec(className || '')
            return !inline && match ? (
              <code className={className} {...props}>
                {children}
              </code>
            ) : (
              <code className={`px-1.5 py-0.5 rounded text-sm ${isDark ? 'bg-white/10 text-blue-300' : 'bg-black/5 text-blue-600'}`} {...props}>
                {children}
              </code>
            )
          },
          pre({ node, children, ...props }) {
            return (
              <pre className={`p-4 rounded-xl overflow-x-auto ${isDark ? 'bg-[#1e293b] border border-white/10' : 'bg-[#f8fafc] border border-black/10'}`} {...props}>
                {children}
              </pre>
            )
          },
          a({ node, children, ...props }) {
            return (
              <a className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer" {...props}>
                {children}
              </a>
            )
          },
          blockquote({ node, children, ...props }) {
            return (
              <blockquote className={`border-l-4 pl-4 italic opacity-80 ${isDark ? 'border-blue-500' : 'border-blue-600'}`} {...props}>
                {children}
              </blockquote>
            )
          }
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
