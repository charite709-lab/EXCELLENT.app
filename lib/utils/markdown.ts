"use client"

import React from 'react'
import ReactMarkdown from 'react-markdown'

type Props = {
  children: string
}

export function Markdown({ children }: Props) {
  return (
    <div className="markdown">
      <ReactMarkdown>{children}</ReactMarkdown>
    </div>
  )
}

export function formatPlainTextToMarkdown(input: string) {
  return input
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
}
