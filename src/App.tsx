import { lazy, Suspense } from 'react'
import { ChatPage } from './web/ChatPage'
import { previewConversationStore } from './web/conversationStorage'

const ChatOverlay = lazy(() =>
  import('./components/chatbot/ChatOverlay').then(({ ChatOverlay }) => ({ default: ChatOverlay })),
)

export default function App() {
  if (new URLSearchParams(window.location.search).get('view') === 'overlay') {
    return (
      <Suspense fallback={<p role="status">Menyiapkan chatbot…</p>}>
        <ChatOverlay
          user={{ name: 'User', role: 'Pengguna' }}
          suggestions={[
            'Dashboard Koperasi',
            'Data penduduk DIY',
            'Statistik pendidikan',
          ]}
          conversationStore={previewConversationStore}
          expandedUrl={new URL('.', window.location.href).href}
        />
      </Suspense>
    )
  }
  return <ChatPage />
}
