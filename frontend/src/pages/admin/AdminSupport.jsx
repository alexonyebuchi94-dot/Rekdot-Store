import { useEffect, useRef, useState } from 'react'
import { api } from '../../admin/api.js'
import { Badge, Btn, Card, Empty, Loading, PageHeader, inputCls, useAdmin, useLoad } from '../../admin/ui.jsx'

function Messages() {
  const { toast } = useAdmin()
  const { data, setData, loading, error } = useLoad('/api/admin/messages')
  const [filter, setFilter] = useState('open')
  const list = (data || []).filter((m) => filter === 'all' || m.status === filter)
  async function mark(m, status) { try { const u = await api(`/api/admin/messages/${m.id}`, { method: 'PUT', body: { status } }); setData((d) => d.map((x) => (x.id === m.id ? u : x))); toast(status === 'resolved' ? 'Marked as resolved' : 'Reopened') } catch (e) { toast(e.message, 'err') } }
  return (
    <>
      <div className="mb-4"><select value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter messages" className={`${inputCls} !w-44`}><option value="open">Open</option><option value="resolved">Resolved</option><option value="all">All</option></select></div>
      <Loading loading={loading} error={error}>
        {list.length === 0 ? <Empty>No {filter === 'all' ? '' : filter} messages.</Empty> : (
          <div className="space-y-3">{list.map((m) => (
            <Card key={m.id}>
              <div className="flex flex-wrap justify-between gap-2"><div><span className="text-ink font-medium">{m.name}</span> <span className="text-muted text-xs">Â· {m.email}</span><div className="text-xs text-cyan m¶»§q«^