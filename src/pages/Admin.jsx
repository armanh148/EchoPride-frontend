import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

/* ============================ DATA ============================ */

const menuGroups = [
  {
    label: 'Main',
    items: [
      { key: 'home', label: 'Home', icon: 'fa-solid fa-house' },
      { key: 'catalog', label: 'Catalog', icon: 'fa-solid fa-box-open' },
      { key: 'finances', label: 'Finances', icon: 'fa-solid fa-sack-dollar' },
      { key: 'customers', label: 'Customers', icon: 'fa-solid fa-users' },
    ],
  },
  {
    label: 'Grow',
    items: [
      { key: 'marketing', label: 'Marketing', icon: 'fa-solid fa-megaphone' },
      { key: 'analytics', label: 'Analytics', icon: 'fa-solid fa-chart-line' },
      { key: 'integrations', label: 'Integrations', icon: 'fa-solid fa-plug' },
      { key: 'channels', label: 'Sales Channels', icon: 'fa-solid fa-store' },
    ],
  },
]

const viewMeta = {
  home: { label: 'Overview', crumb: 'Home / Overview' },
  catalog: { label: 'Catalog', crumb: 'Catalog / Inventory' },
  finances: { label: 'Finances', crumb: 'Finances / Earnings & Payouts' },
  customers: { label: 'Customers', crumb: 'Customers / Registered users' },
  marketing: { label: 'Marketing', crumb: 'Marketing / Campaigns & Discounts' },
  analytics: { label: 'Analytics', crumb: 'Analytics / Traffic & Conversion' },
  integrations: { label: 'Integrations', crumb: 'Integrations / Connected apps' },
  channels: { label: 'Sales Channels', crumb: 'Sales Channels / Store & Platforms' },
  settings: { label: 'Settings', crumb: 'Settings / Profile & Store config' },
}

const periods = {
  Day: { views: '4,320', visits: '1,205', orders: '148', conversion: '12.3%', viewsDelta: '+8.2%', visitsDelta: '+4.1%', ordersDelta: '+12.5%', conversionDelta: '+0.8%' },
  Week: { views: '31,804', visits: '8,940', orders: '1,062', conversion: '11.9%', viewsDelta: '+6.9%', visitsDelta: '+3.2%', ordersDelta: '+9.7%', conversionDelta: '+0.5%' },
  Month: { views: '148,225', visits: '41,306', orders: '5,412', conversion: '13.1%', viewsDelta: '+14.6%', visitsDelta: '+7.8%', ordersDelta: '+18.4%', conversionDelta: '+1.2%' },
  Year: { views: '1.92M', visits: '524,880', orders: '64,118', conversion: '12.2%', viewsDelta: '+22.4%', visitsDelta: '+15.1%', ordersDelta: '+26.9%', conversionDelta: '+1.6%' },
}

const revenueByMonth = { label: 'Revenue', months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], values: [42, 55, 48, 61, 74, 68, 82, 96, 88, 105, 118, 132], unit: 'k' }
const ordersByMonth = { label: 'Orders', months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], values: [220, 310, 275, 380, 460, 420, 510, 590, 545, 640, 720, 805], unit: '' }

const revenueTotals = { Day: '$18,420', Week: '$96,310', Month: '$438,200', Year: '$3.42M' }
const revenueGains = { Day: '+9.4%', Week: '+11.8%', Month: '+12.4%', Year: '+18.9%' }

const advisorTips = [
  { icon: 'fa-solid fa-bolt', title: 'Run a flash sale', text: 'Time-limited discounts lift conversions up to 34% during low-traffic hours.', tag: 'Boost sales' },
  { icon: 'fa-solid fa-truck-fast', title: 'Free shipping threshold', text: 'Free shipping over $75 raises average order value by 18% in your category.', tag: 'AOV up' },
  { icon: 'fa-solid fa-calendar-star', title: 'Season launch prep', text: 'Basketball season spikes begin in October — plan your inventory now.', tag: 'Seasonal' },
]

const salesEvents = [
  { label: 'Cyber Week Sale', date: 'Nov 24 – Dec 2', status: 'Live', color: 'bg-[#baf120] text-black' },
  { label: 'Basketball Season Launch', date: 'Oct 14', status: 'Scheduled', color: 'bg-white/10 text-gray-300' },
  { label: 'Spring Training Drop', date: 'Mar 2', status: 'Draft', color: 'bg-white/10 text-gray-300' },
]

const productsSummary = [
  { label: 'Active listings', value: 128, pct: 82, color: 'bg-[#baf120]' },
  { label: 'Expired', value: 14, pct: 9, color: 'bg-amber-400' },
  { label: 'Sold out', value: 9, pct: 6, color: 'bg-gray-500' },
]

const activities = [
  { icon: 'fa-solid fa-heart', tint: 'bg-rose-500/15 text-rose-400', text: 'New customer favorited your shop', sub: 'Alex M.', time: '2 min ago' },
  { icon: 'fa-solid fa-cart-shopping', tint: 'bg-[#baf120]/15 text-[#baf120]', text: 'Order #EP-2041 paid', sub: '$95.00 · Basketball Jersey', time: '28 min ago' },
  { icon: 'fa-solid fa-bag-shopping', tint: 'bg-sky-500/15 text-sky-400', text: 'Customer purchased a product', sub: 'Training Hoodie · $50.00', time: '1 hr ago' },
  { icon: 'fa-solid fa-hashtag', tint: 'bg-violet-500/15 text-violet-400', text: 'New follower from Instagram', sub: '@teamcourtside', time: '3 hrs ago' },
  { icon: 'fa-solid fa-star', tint: 'bg-amber-500/15 text-amber-400', text: '5-star review received', sub: 'Coach Jacket · “Perfect fit”', time: 'Yesterday' },
  { icon: 'fa-solid fa-envelope-open-text', tint: 'bg-gray-500/15 text-gray-400', text: 'Marketing campaign opened', sub: '“New Season Arrivals” · 41%', time: 'Yesterday' },
]

const initialProducts = [
  { id: 1, name: 'Basketball Jersey Pro', sku: 'EP-JER-001', category: 'Apparel', price: 95.0, stock: 128, status: 'Active' },
  { id: 2, name: 'Training Hoodie', sku: 'EP-HOD-014', category: 'Apparel', price: 50.0, stock: 76, status: 'Active' },
  { id: 3, name: 'Coach Jacket', sku: 'EP-JKT-009', category: 'Outerwear', price: 120.0, stock: 0, status: 'Sold out' },
  { id: 4, name: 'Pro Backpack', sku: 'EP-BAG-003', category: 'Accessories', price: 68.0, stock: 41, status: 'Active' },
  { id: 5, name: 'Wristband 6-pack', sku: 'EP-WRS-022', category: 'Accessories', price: 12.0, stock: 14, status: 'Expired' },
  { id: 6, name: 'Track Pants', sku: 'EP-PNT-018', category: 'Apparel', price: 45.0, stock: 210, status: 'Active' },
  { id: 7, name: 'Team Cap', sku: 'EP-CAP-005', category: 'Accessories', price: 25.0, stock: 88, status: 'Active' },
  { id: 8, name: 'Insulated Bottle', sku: 'EP-BTL-011', category: 'Accessories', price: 32.0, stock: 0, status: 'Sold out' },
]

const payoutLogs = [
  { id: 'PO-09231', date: 'Jul 28, 2026', method: 'Bank ·• 3841', amount: '$12,400.00', status: 'Paid' },
  { id: 'PO-09230', date: 'Jul 14, 2026', method: 'PayPal · hello@echopride.com', amount: '$11,850.00', status: 'Paid' },
  { id: 'PO-09229', date: 'Jun 30, 2026', method: 'Bank ·• 3841', amount: '$14,120.00', status: 'Paid' },
  { id: 'PO-09228', date: 'Jun 16, 2026', method: 'Bank ·• 3841', amount: '$9,760.00', status: 'Pending' },
  { id: 'PO-09227', date: 'Jun 02, 2026', method: 'PayPal · hello@echopride.com', amount: '$11,300.00', status: 'Paid' },
]

const financeCards = [
  { icon: 'fa-solid fa-cart-shopping', tint: 'bg-[#baf120]/15 text-[#baf120]', label: 'Gross sales', value: '$438,200', sub: '+12.4% vs last month' },
  { icon: 'fa-solid fa-receipt', tint: 'bg-amber-500/15 text-amber-400', label: 'Fees & taxes', value: '$24,310', sub: 'Processing & platform fees' },
  { icon: 'fa-solid fa-scale-balanced', tint: 'bg-sky-500/15 text-sky-400', label: 'Net earnings', value: '$413,890', sub: 'After fees & refunds' },
  { icon: 'fa-solid fa-money-bill-transfer', tint: 'bg-violet-500/15 text-violet-400', label: 'Pending payouts', value: '$38,520', sub: 'Next payout Aug 15' },
]

const customersData = [
  { name: 'Alex Morgan', email: 'alex.m@example.com', orders: 12, spent: '$1,240', joined: 'Jan 2025', status: 'Active' },
  { name: 'Sofia Reyes', email: 'sofia.r@example.com', orders: 8, spent: '$865', joined: 'Mar 2025', status: 'Active' },
  { name: 'Danny Kim', email: 'danny.k@example.com', orders: 21, spent: '$2,310', joined: 'Nov 2024', status: 'Active' },
  { name: 'Priya Shah', email: 'priya.s@example.com', orders: 3, spent: '$195', joined: 'Jun 2026', status: 'New' },
  { name: 'Marcus Bell', email: 'marcus.b@example.com', orders: 15, spent: '$1,780', joined: 'Feb 2025', status: 'Active' },
  { name: 'Lena Fischer', email: 'lena.f@example.com', orders: 0, spent: '$0', joined: 'Jul 2026', status: 'Inactive' },
]

const banners = [
  { id: 1, title: 'Summer Sale — Up to 40% off', placement: 'Homepage hero', views: '48,210', ctr: '6.8%', active: true },
  { id: 2, title: 'New Season Arrivals', placement: 'Catalog top', views: '31,540', ctr: '4.2%', active: true },
  { id: 3, title: 'Free Shipping Over $75', placement: 'Cart page', views: '18,920', ctr: '5.1%', active: true },
  { id: 4, title: 'Team Member Discount 10%', placement: 'Product pages', views: '9,740', ctr: '2.9%', active: false },
]

const discountCodes = [
  { code: 'SUMMER40', type: 'Percentage', value: '40% off', usage: '1,284 / 2,000', status: 'Active' },
  { code: 'FREESHIP75', type: 'Free shipping', value: '$75 min', usage: '866 / ∞', status: 'Active' },
  { code: 'TEAM10', type: 'Percentage', value: '10% off', usage: '412 / 1,000', status: 'Active' },
  { code: 'WELCOME15', type: 'Percentage', value: '15% off', usage: '0 / 500', status: 'Draft' },
]

const campaigns = [
  { name: 'New Season Arrivals', channel: 'Email', clicks: '18,420', impressions: '96,300', status: 'Live' },
  { name: 'Basketball Drop Teasers', channel: 'Instagram', clicks: '9,850', impressions: '148,200', status: 'Live' },
  { name: 'Winter Clearance Blast', channel: 'TikTok', clicks: '6,120', impressions: '112,400', status: 'Draft' },
]

const trafficCards = [
  { icon: 'fa-solid fa-display', tint: 'bg-sky-500/15 text-sky-400', label: 'Sessions', value: '82,410', delta: '+6.4%', spark: [18, 22, 20, 28, 25, 34, 31, 40] },
  { icon: 'fa-solid fa-user-group', tint: 'bg-[#baf120]/15 text-[#baf120]', label: 'Unique visitors', value: '41,306', delta: '+4.2%', spark: [24, 21, 27, 25, 32, 29, 37, 35] },
  { icon: 'fa-solid fa-clone', tint: 'bg-violet-500/15 text-violet-400', label: 'Pages per visit', value: '3.8', delta: '+0.6%', spark: [12, 14, 13, 15, 14, 16, 15, 17] },
  { icon: 'fa-solid fa-arrow-trend-down', tint: 'bg-amber-500/15 text-amber-400', label: 'Bounce rate', value: '31.2%', delta: '-2.1%', spark: [20, 19, 21, 18, 17, 16, 15, 14] },
]

const funnel = [
  { label: 'Visited store', value: 41820 },
  { label: 'Viewed product', value: 29640 },
  { label: 'Added to cart', value: 12410 },
  { label: 'Reached checkout', value: 7880 },
  { label: 'Purchased', value: 5412 },
]

const sources = [
  { name: 'Google search', icon: 'fa-brands fa-google', sessions: '18,420', pct: 31 },
  { name: 'Instagram', icon: 'fa-brands fa-instagram', sessions: '11,240', pct: 19 },
  { name: 'Direct', icon: 'fa-solid fa-globe', sessions: '9,780', pct: 16 },
  { name: 'TikTok', icon: 'fa-brands fa-tiktok', sessions: '6,410', pct: 11 },
  { name: 'Email', icon: 'fa-solid fa-envelope', sessions: '4,930', pct: 8 },
]

const integrationApps = [
  { name: 'Shopify', icon: 'fa-brands fa-shopify', desc: 'Sync orders & inventory', connected: true },
  { name: 'Stripe', icon: 'fa-brands fa-stripe', desc: 'Card payments & payouts', connected: true },
  { name: 'Instagram', icon: 'fa-brands fa-instagram', desc: 'Shop posts & tagging', connected: true },
  { name: 'Mailchimp', icon: 'fa-brands fa-mailchimp', desc: 'Email campaigns', connected: false },
  { name: 'Slack', icon: 'fa-brands fa-slack', desc: 'Order & event alerts', connected: false },
  { name: 'Zapier', icon: 'fa-brands fa-zapier', desc: 'Automations & workflows', connected: false },
]

const webhooks = [
  { event: 'order.paid', url: 'https://api.echopride.com/hooks/order-paid', status: 'Active' },
  { event: 'product.updated', url: 'https://api.echopride.com/hooks/product-updated', status: 'Active' },
  { event: 'customer.created', url: 'https://api.echopride.com/hooks/customer-created', status: 'Inactive' },
]

const channelsData = [
  { name: 'Online Store', icon: 'fa-solid fa-globe', desc: 'echopride.com — live', status: 'Connected' },
  { name: 'Shopify', icon: 'fa-brands fa-shopify', desc: 'Syncs every 5 min', status: 'Connected' },
  { name: 'Amazon', icon: 'fa-brands fa-amazon', desc: 'FBA catalog linked', status: 'Connected' },
  { name: 'Etsy', icon: 'fa-brands fa-etsy', desc: 'Not connected', status: 'Disconnected' },
  { name: 'eBay', icon: 'fa-brands fa-ebay', desc: 'Not connected', status: 'Disconnected' },
  { name: 'Instagram Shopping', icon: 'fa-brands fa-instagram', desc: 'Product tags enabled', status: 'Connected' },
  { name: 'TikTok Shop', icon: 'fa-brands fa-tiktok', desc: 'Not connected', status: 'Disconnected' },
]

/* ============================ SHARED UI ============================ */

const inputCls =
  'w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder-gray-600 outline-none transition-colors focus:border-[#baf120] focus:bg-white/10'
const labelCls = 'block text-[11px] font-black uppercase tracking-widest text-gray-500 mb-1.5'
const thCls = 'text-left text-[10px] font-black uppercase tracking-widest text-gray-500 px-4 py-3 whitespace-nowrap'
const tdCls = 'px-4 py-3.5 text-sm'

function Card({ children, className = '' }) {
  return <div className={`bg-[#0d1117] border border-white/10 rounded-2xl ${className}`}>{children}</div>
}

function SectionTitle({ icon, tint, title, action }) {
  return (
    <div className="flex items-center justify-between mb-5">
      <div className="flex items-center gap-3">
        <div className={`w-9 h-9 rounded-xl ${tint} flex items-center justify-center`}>
          <i className={icon}></i>
        </div>
        <h3 className="text-sm font-black uppercase tracking-wider">{title}</h3>
      </div>
      {action}
    </div>
  )
}

function StatCard({ icon, tint, label, value, sub }) {
  return (
    <Card className="p-5 hover:border-white/20 transition-colors">
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-10 h-10 rounded-xl ${tint} flex items-center justify-center`}>
          <i className={`${icon} text-sm`}></i>
        </div>
      </div>
      <p className="text-2xl font-black tracking-tight">{value}</p>
      <p className="text-xs text-gray-500 mt-1">{label}</p>
      <p className="text-[11px] font-bold text-green-400 mt-2">{sub}</p>
    </Card>
  )
}

function StatusBadge({ status }) {
  const map = {
    Active: 'bg-[#baf120]/15 text-[#baf120]',
    'Sold out': 'bg-white/10 text-gray-400',
    Expired: 'bg-amber-500/15 text-amber-400',
    Pending: 'bg-amber-500/15 text-amber-400',
    Paid: 'bg-[#baf120]/15 text-[#baf120]',
    Completed: 'bg-[#baf120]/15 text-[#baf120]',
    Live: 'bg-[#baf120]/15 text-[#baf120]',
    Draft: 'bg-white/10 text-gray-400',
    Connected: 'bg-[#baf120]/15 text-[#baf120]',
    Disconnected: 'bg-rose-500/15 text-rose-400',
    Refunded: 'bg-rose-500/15 text-rose-400',
    New: 'bg-sky-500/15 text-sky-400',
    Inactive: 'bg-white/10 text-gray-400',
  }
  const cls = map[status] || 'bg-white/10 text-gray-400'
  return <span className={`inline-block text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full ${cls}`}>{status}</span>
}

function Toggle({ on, onClick, label }) {
  return (
    <button onClick={onClick} aria-label={label} role="switch" aria-checked={on} className={`relative w-10 h-6 rounded-full transition-colors shrink-0 ${on ? 'bg-[#baf120]' : 'bg-white/10'}`}>
      <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all ${on ? 'left-[18px]' : 'left-0.5'}`}></span>
    </button>
  )
}

function Modal({ open, onClose, title, children }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[#0d1117] border border-white/10 rounded-2xl shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <h3 className="text-sm font-black uppercase tracking-wider">{title}</h3>
          <button onClick={onClose} className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-rose-500 flex items-center justify-center transition-colors">
            <i className="fa-solid fa-xmark text-xs"></i>
          </button>
        </div>
        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  )
}

function Sparkline({ data, color = '#baf120' }) {
  const w = 96
  const h = 30
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  const step = w / (data.length - 1)
  const pts = data.map((v, i) => [i * step, h - 4 - ((v - min) / range) * (h - 10)])
  const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-24 h-8 overflow-visible">
      <path d={`${line} L${w},${h} L0,${h} Z`} fill={color} opacity="0.08" />
      <path d={line} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function RevenueChart({ metric, hovered, setHovered }) {
  const { label, months, values, unit } = metric
  const W = 620
  const H = 210
  const padL = 14
  const padR = 14
  const padT = 18
  const padB = 26
  const plotW = W - padL - padR
  const slot = plotW / values.length
  const barW = Math.min(26, slot * 0.5)
  const max = Math.max(...values) * 1.12
  const baseY = H - padB
  const cy = (v) => baseY - (v / max) * (H - padT - padB)

  const centers = values.map((v, i) => padL + slot * i + slot / 2)
  const topPts = values.map((v, i) => [centers[i], cy(v)])
  const line = topPts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')
  const area = `${line} L${centers[values.length - 1]},${baseY} L${centers[0]},${baseY} Z`
  const gridLines = [0, 0.25, 0.5, 0.75, 1]

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
      <defs>
        <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#baf120" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#baf120" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="barFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#baf120" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#7a9e14" stopOpacity="0.55" />
        </linearGradient>
      </defs>

      {gridLines.map((g) => {
        const y = padT + (1 - g) * (H - padT - padB)
        return (
          <g key={g}>
            <line x1={padL} y1={y} x2={W - padR} y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          </g>
        )
      })}

      {values.map((v, i) => {
        const h = baseY - cy(v)
        return (
          <rect key={i} x={centers[i] - barW / 2} y={cy(v)} width={barW} height={h} rx="4" fill={hovered === i ? '#ffffff' : 'url(#barFill)'} className="transition-all duration-150" />
        )
      })}

      <path d={area} fill="url(#revFill)" />
      <path d={line} fill="none" stroke="#baf120" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

      {values.map((v, i) => (
        <circle key={`c${i}`} cx={centers[i]} cy={cy(v)} r={hovered === i ? 5 : 3} fill="#0d1117" stroke="#baf120" strokeWidth="2" className="transition-all duration-150" />
      ))}

      {values.map((v, i) => (
        <rect key={`hit${i}`} x={padL + slot * i} y={padT} width={slot} height={H - padT - padB} fill="transparent" onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)} />
      ))}

      {months.map((m, i) => (
        <text key={`m${i}`} x={centers[i]} y={H - 6} textAnchor="middle" fontSize="10" fill={hovered === i ? '#baf120' : '#64748b'} className="select-none" style={{ fontWeight: hovered === i ? 700 : 500 }}>
          {m}
        </text>
      ))}

      {hovered !== null && (
        <g transform={`translate(${Math.min(Math.max(centers[hovered], 52), W - 52)}, ${Math.max(cy(values[hovered]) - 46, 6)})`}>
          <rect x="-46" y="-24" width="92" height="38" rx="8" fill="#0d1117" stroke="rgba(255,255,255,0.15)" />
          <text textAnchor="middle" y="-8" fontSize="10" fill="#94a3b8" fontWeight="600">{months[hovered]} · {label}</text>
          <text textAnchor="middle" y="8" fontSize="14" fill="#baf120" fontWeight="800">{values[hovered]}{unit}</text>
        </g>
      )}
    </svg>
  )
}

/* ============================ VIEWS ============================ */

function HomeView({ go }) {
  const [period, setPeriod] = useState('Month')
  const [metric, setMetric] = useState('revenue')
  const [hovered, setHovered] = useState(null)

  const p = periods[period]
  const chartMetric = metric === 'revenue' ? revenueByMonth : ordersByMonth
  const kpis = [
    { label: 'Total Views', value: p.views, delta: p.viewsDelta, icon: 'fa-solid fa-eye', tint: 'bg-sky-500/15 text-sky-400', spark: [12, 18, 15, 24, 22, 30, 27, 38] },
    { label: 'Visits', value: p.visits, delta: p.visitsDelta, icon: 'fa-solid fa-user-group', tint: 'bg-[#baf120]/15 text-[#baf120]', spark: [20, 16, 26, 22, 34, 30, 40, 36] },
    { label: 'Orders', value: p.orders, delta: p.ordersDelta, icon: 'fa-solid fa-cart-shopping', tint: 'bg-violet-500/15 text-violet-400', spark: [8, 12, 10, 18, 15, 24, 22, 31] },
    { label: 'Conversion Rate', value: p.conversion, delta: p.conversionDelta, icon: 'fa-solid fa-percent', tint: 'bg-amber-500/15 text-amber-400', spark: [9, 11, 10, 12, 11, 13, 12, 14] },
  ]

  return (
    <>
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-black tracking-tight">Overview</h2>
            <p className="text-xs text-gray-500">How your store is performing right now.</p>
          </div>
          <div className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-xl p-1">
            {['Day', 'Week', 'Month', 'Year'].map((t) => (
              <button key={t} onClick={() => setPeriod(t)} className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${period === t ? 'bg-[#baf120] text-black' : 'text-gray-400 hover:text-white'}`}>
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {kpis.map((kpi) => (
            <Card key={kpi.label} className="p-5 hover:border-white/20 transition-colors">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-10 h-10 rounded-xl ${kpi.tint} flex items-center justify-center`}>
                  <i className={`${kpi.icon} text-sm`}></i>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-green-400">
                  <i className="fa-solid fa-arrow-trend-up text-[10px]"></i>
                  {kpi.delta}
                </span>
              </div>
              <p className="text-2xl md:text-[1.7rem] font-black tracking-tight">{kpi.value}</p>
              <p className="text-xs text-gray-500 mt-1 mb-3">{kpi.label}</p>
              <Sparkline data={kpi.spark} />
            </Card>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 bg-[#0d1117] border border-white/10 rounded-2xl p-6">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wider font-bold">Total Revenue</p>
              <p className="text-3xl md:text-4xl font-black tracking-tight mt-1">{revenueTotals[period]}</p>
              <p className="text-xs font-bold text-green-400 mt-1.5">
                <i className="fa-solid fa-circle-arrow-up mr-1"></i>
                {revenueGains[period]} from last {period.toLowerCase()}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-xl p-1">
                <button onClick={() => setMetric('revenue')} className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${metric === 'revenue' ? 'bg-[#baf120] text-black' : 'text-gray-400 hover:text-white'}`}>
                  Revenue
                </button>
                <button onClick={() => setMetric('orders')} className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${metric === 'orders' ? 'bg-[#baf120] text-black' : 'text-gray-400 hover:text-white'}`}>
                  Orders
                </button>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] text-gray-500 font-bold">
                <i className="fa-solid fa-circle text-[7px] text-[#baf120]"></i>
                {chartMetric.label}
              </span>
            </div>
          </div>
          <RevenueChart metric={chartMetric} hovered={hovered} setHovered={setHovered} />
        </div>

        <div className="bg-[#0d1117] border border-white/10 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-[#baf120]/15 text-[#baf120] flex items-center justify-center">
                <i className="fa-solid fa-wand-magic-sparkles"></i>
              </div>
              <h3 className="text-sm font-black uppercase tracking-wider">Shop Advisor</h3>
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest bg-[#baf120] text-black px-2 py-1 rounded-full">AI</span>
          </div>

          <p className="text-xs text-gray-500 mb-4">Upcoming sales events</p>
          <div className="space-y-2.5 mb-6">
            {salesEvents.map((e) => (
              <div key={e.label} className="flex items-center justify-between gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-3">
                <div className="min-w-0">
                  <p className="text-sm font-bold truncate">{e.label}</p>
                  <p className="text-[11px] text-gray-500">{e.date}</p>
                </div>
                <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full shrink-0 ${e.color}`}>{e.status}</span>
              </div>
            ))}
          </div>

          <p className="text-xs text-gray-500 mb-4">Recommended for you</p>
          <div className="space-y-3">
            {advisorTips.map((tip) => (
              <div key={tip.title} className="rounded-xl bg-gradient-to-br from-[#baf120]/10 to-transparent border border-[#baf120]/20 p-4">
                <div className="flex items-center gap-2 mb-2">
                  <i className={`${tip.icon} text-[#baf120] text-sm`}></i>
                  <h4 className="text-sm font-bold">{tip.title}</h4>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">{tip.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="bg-[#0d1117] border border-white/10 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-violet-500/15 text-violet-400 flex items-center justify-center">
                <i className="fa-solid fa-box"></i>
              </div>
              <h3 className="text-sm font-black uppercase tracking-wider">Products</h3>
            </div>
            <button onClick={() => go('catalog')} className="text-xs font-bold text-[#baf120] hover:underline">
              Manage catalog <i className="fa-solid fa-arrow-right text-[10px]"></i>
            </button>
          </div>

          <p className="text-3xl font-black tracking-tight">151</p>
          <p className="text-xs text-gray-500 mt-1 mb-6">Total listings in your catalog</p>

          <div className="space-y-4">
            {productsSummary.map((item) => (
              <div key={item.label}>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span className="text-gray-400">{item.label}</span>
                  <span className="font-bold text-white">{item.value}</span>
                </div>
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.pct}%` }}></div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-white/10">
            <button onClick={() => go('catalog')} className="w-full flex items-center justify-center gap-2 text-xs font-bold text-gray-300 border border-white/10 hover:border-[#baf120] hover:text-white rounded-xl px-4 py-3 transition-colors">
              <i className="fa-solid fa-plus text-[11px]"></i>
              Add product
            </button>
          </div>
        </div>

        <div className="lg:col-span-2 bg-[#0d1117] border border-white/10 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-sky-500/15 text-sky-400 flex items-center justify-center">
                <i className="fa-solid fa-clock-rotate-left"></i>
              </div>
              <h3 className="text-sm font-black uppercase tracking-wider">Recent Activities</h3>
            </div>
            <span className="text-xs font-bold text-gray-500">Today</span>
          </div>

          <div className="relative">
            <div className="absolute left-[19px] top-3 bottom-3 w-px bg-white/10"></div>
            <div className="space-y-1">
              {activities.map((a) => (
                <div key={a.text} className="relative flex items-center gap-4 py-2.5">
                  <div className={`relative z-10 w-10 h-10 rounded-full ${a.tint} flex items-center justify-center shrink-0 border border-white/10`}>
                    <i className={`${a.icon} text-sm`}></i>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-gray-200 truncate">{a.text}</p>
                    <p className="text-[11px] text-gray-500 truncate">{a.sub}</p>
                  </div>
                  <span className="text-[11px] text-gray-500 shrink-0">{a.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function CatalogView() {
  const [products, setProducts] = useState(initialProducts)
  const [query, setQuery] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ name: '', sku: '', category: 'Apparel', price: '', stock: '', status: 'Active' })
  const [toast, setToast] = useState(null)

  const filtered = products.filter(
    (p) => p.name.toLowerCase().includes(query.toLowerCase()) || p.sku.toLowerCase().includes(query.toLowerCase())
  )

  const openAdd = () => {
    setEditing(null)
    setForm({ name: '', sku: '', category: 'Apparel', price: '', stock: '', status: 'Active' })
    setModalOpen(true)
  }

  const openEdit = (p) => {
    setEditing(p)
    setForm({ name: p.name, sku: p.sku, category: p.category, price: String(p.price), stock: String(p.stock), status: p.status })
    setModalOpen(true)
  }

  const save = () => {
    if (!form.name.trim() || !form.sku.trim()) {
      setToast({ type: 'error', msg: 'Product name and SKU are required.' })
      return
    }
    if (editing) {
      setProducts((prev) => prev.map((p) => (p.id === editing.id ? { ...editing, ...form, price: Number(form.price) || 0, stock: Number(form.stock) || 0 } : p)))
      setToast({ type: 'ok', msg: `"${form.name}" updated.` })
    } else {
      const id = Math.max(...products.map((p) => p.id), 0) + 1
      setProducts((prev) => [...prev, { id, name: form.name, sku: form.sku, category: form.category, price: Number(form.price) || 0, stock: Number(form.stock) || 0, status: form.status }])
      setToast({ type: 'ok', msg: `"${form.name}" added to catalog.` })
    }
    setModalOpen(false)
    setTimeout(() => setToast(null), 2500)
  }

  const remove = (p) => {
    setProducts((prev) => prev.filter((x) => x.id !== p.id))
    setToast({ type: 'ok', msg: `"${p.name}" removed.` })
    setTimeout(() => setToast(null), 2500)
  }

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  return (
    <>
      {toast && (
        <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-bold shadow-xl ${toast.type === 'ok' ? 'bg-[#0d1117] border-[#baf120]/40 text-[#baf120]' : 'bg-[#0d1117] border-rose-500/40 text-rose-400'}`}>
          <i className={`fa-solid ${toast.type === 'ok' ? 'fa-circle-check' : 'fa-circle-exclamation'}`}></i>
          {toast.msg}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-black tracking-tight">Catalog & Inventory</h2>
          <p className="text-xs text-gray-500">{products.length} products · {products.filter((p) => p.stock > 0).length} in stock</p>
        </div>
        <button onClick={openAdd} className="inline-flex items-center gap-2 bg-[#baf120] hover:bg-[#a6e216] text-black font-bold text-xs uppercase tracking-widest px-5 py-2.5 rounded-xl transition-colors">
          <i className="fa-solid fa-plus text-[11px]"></i>
          Add product
        </button>
      </div>

      <Card>
        <div className="flex flex-wrap items-center gap-3 p-4 border-b border-white/10">
          <div className="relative flex-1 min-w-[200px]">
            <i className="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 text-xs"></i>
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name or SKU…" className={`${inputCls} pl-10`} />
          </div>
          <div className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-xl p-1">
            {['All', 'Active', 'Expired', 'Sold out'].map((f) => (
              <button key={f} className="px-3 py-1.5 rounded-lg text-xs font-bold text-gray-400 hover:text-white transition-colors">
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className={thCls}>Product</th>
                <th className={thCls}>SKU</th>
                <th className={thCls}>Category</th>
                <th className={thCls}>Price</th>
                <th className={thCls}>Stock</th>
                <th className={thCls}>Status</th>
                <th className={`${thCls} text-right`}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="border-b border-white/5 last:border-0 hover:bg-white/[0.03] transition-colors">
                  <td className={`${tdCls} font-bold text-white`}>{p.name}</td>
                  <td className={`${tdCls} text-gray-500 font-mono text-xs`}>{p.sku}</td>
                  <td className={`${tdCls} text-gray-400`}>{p.category}</td>
                  <td className={`${tdCls} text-gray-200`}>${p.price.toFixed(2)}</td>
                  <td className={tdCls}>
                    <span className={`font-bold ${p.stock === 0 ? 'text-rose-400' : p.stock < 20 ? 'text-amber-400' : 'text-white'}`}>{p.stock}</span>
                  </td>
                  <td className={tdCls}>
                    <StatusBadge status={p.status} />
                  </td>
                  <td className={`${tdCls} text-right whitespace-nowrap`}>
                    <button onClick={() => openEdit(p)} className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-[#baf120] hover:border-[#baf120] transition-colors mr-1.5" aria-label="Edit">
                      <i className="fa-solid fa-pen text-[11px]"></i>
                    </button>
                    <button onClick={() => remove(p)} className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-rose-400 hover:border-rose-500 transition-colors" aria-label="Delete">
                      <i className="fa-solid fa-trash text-[11px]"></i>
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="7" className="px-4 py-10 text-center text-sm text-gray-500">No products match "{query}".</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit product' : 'Add product'}>
        <div className="space-y-4">
          <div>
            <label className={labelCls}>Product name</label>
            <input value={form.name} onChange={set('name')} placeholder="e.g. Pro Basketball Jersey" className={inputCls} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>SKU</label>
              <input value={form.sku} onChange={set('sku')} placeholder="EP-JER-002" className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Category</label>
              <select value={form.category} onChange={set('category')} className={inputCls}>
                {['Apparel', 'Outerwear', 'Accessories', 'Equipment'].map((c) => (
                  <option key={c} value={c} className="bg-[#0d1117]">{c}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Price ($)</label>
              <input type="number" min="0" step="0.01" value={form.price} onChange={set('price')} placeholder="0.00" className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Stock</label>
              <input type="number" min="0" value={form.stock} onChange={set('stock')} placeholder="0" className={inputCls} />
            </div>
          </div>
          <div>
            <label className={labelCls}>Status</label>
            <select value={form.status} onChange={set('status')} className={inputCls}>
              {['Active', 'Expired', 'Sold out'].map((s) => (
                <option key={s} value={s} className="bg-[#0d1117]">{s}</option>
              ))}
            </select>
          </div>
          <div className="flex items-center justify-end gap-2 pt-2">
            <button onClick={() => setModalOpen(false)} className="px-4 py-2.5 rounded-xl text-sm font-bold text-gray-400 border border-white/10 hover:text-white hover:border-white/20 transition-colors">
              Cancel
            </button>
            <button onClick={save} className="px-5 py-2.5 rounded-xl text-sm font-black bg-[#baf120] text-black hover:bg-[#a6e216] transition-colors">
              {editing ? 'Save changes' : 'Add product'}
            </button>
          </div>
        </div>
      </Modal>
    </>
  )
}

function FinancesView() {
  const [hovered, setHovered] = useState(null)
  return (
    <>
      <div>
        <h2 className="text-lg font-black tracking-tight">Finances</h2>
        <p className="text-xs text-gray-500">Earnings, revenue and payout history.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {financeCards.map((c) => (
          <StatCard key={c.label} {...c} />
        ))}
      </div>

      <Card className="p-6">
        <SectionTitle icon="fa-solid fa-chart-column" tint="bg-[#baf120]/15 text-[#baf120]" title="Revenue — last 12 months" />
        <RevenueChart metric={revenueByMonth} hovered={hovered} setHovered={setHovered} />
      </Card>

      <Card>
        <div className="p-6 pb-0">
          <SectionTitle icon="fa-solid fa-money-bill-wave" tint="bg-violet-500/15 text-violet-400" title="Payout logs" action={<button className="text-xs font-bold text-[#baf120] hover:underline">Export <i className="fa-solid fa-download text-[10px]"></i></button>} />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className={thCls}>Payout ID</th>
                <th className={thCls}>Date</th>
                <th className={thCls}>Method</th>
                <th className={thCls}>Amount</th>
                <th className={thCls}>Status</th>
              </tr>
            </thead>
            <tbody>
              {payoutLogs.map((p) => (
                <tr key={p.id} className="border-b border-white/5 last:border-0 hover:bg-white/[0.03] transition-colors">
                  <td className={`${tdCls} font-mono text-xs text-gray-400`}>{p.id}</td>
                  <td className={`${tdCls} text-gray-300`}>{p.date}</td>
                  <td className={`${tdCls} text-gray-400`}>{p.method}</td>
                  <td className={`${tdCls} font-bold text-white`}>{p.amount}</td>
                  <td className={tdCls}>
                    <StatusBadge status={p.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  )
}

function CustomersView() {
  const customerStats = [
    { icon: 'fa-solid fa-users', tint: 'bg-sky-500/15 text-sky-400', label: 'Total customers', value: '12,482', sub: '+9.2% this quarter' },
    { icon: 'fa-solid fa-user-plus', tint: 'bg-[#baf120]/15 text-[#baf120]', label: 'New this month', value: '1,204', sub: '+14.6% vs last month' },
    { icon: 'fa-solid fa-repeat', tint: 'bg-violet-500/15 text-violet-400', label: 'Repeat purchase rate', value: '34.6%', sub: '+2.1% vs last month' },
    { icon: 'fa-solid fa-heart', tint: 'bg-amber-500/15 text-amber-400', label: 'Avg. lifetime value', value: '$286', sub: '+6.8% vs last month' },
  ]
  return (
    <>
      <div>
        <h2 className="text-lg font-black tracking-tight">Customers</h2>
        <p className="text-xs text-gray-500">Registered users, buyers and their activity.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {customerStats.map((c) => (
          <StatCard key={c.label} {...c} />
        ))}
      </div>

      <Card>
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 border-b border-white/10">
          <div className="relative flex-1 min-w-[200px]">
            <i className="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 text-xs"></i>
            <input placeholder="Search customers…" className={`${inputCls} pl-10`} />
          </div>
          <button className="inline-flex items-center gap-2 bg-white/5 border border-white/10 hover:border-[#baf120] text-xs font-bold text-gray-300 hover:text-white rounded-xl px-4 py-2.5 transition-colors">
            <i className="fa-solid fa-download text-[11px]"></i>
            Export list
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className={thCls}>Customer</th>
                <th className={thCls}>Orders</th>
                <th className={thCls}>Total spent</th>
                <th className={thCls}>Joined</th>
                <th className={thCls}>Status</th>
              </tr>
            </thead>
            <tbody>
              {customersData.map((c) => (
                <tr key={c.email} className="border-b border-white/5 last:border-0 hover:bg-white/[0.03] transition-colors">
                  <td className={tdCls}>
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs font-black text-[#baf120] shrink-0">
                        {c.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}
                      </span>
                      <div className="min-w-0">
                        <p className="font-bold text-white truncate">{c.name}</p>
                        <p className="text-xs text-gray-500 truncate">{c.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className={`${tdCls} text-gray-300`}>{c.orders}</td>
                  <td className={`${tdCls} font-bold text-white`}>{c.spent}</td>
                  <td className={`${tdCls} text-gray-400`}>{c.joined}</td>
                  <td className={tdCls}>
                    <StatusBadge status={c.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  )
}

function MarketingView() {
  const [bannerList, setBannerList] = useState(banners)
  const [codes, setCodes] = useState(discountCodes)
  const toggleBanner = (id) => setBannerList((prev) => prev.map((b) => (b.id === id ? { ...b, active: !b.active } : b)))
  const [copied, setCopied] = useState(null)
  const copy = (code) => {
    navigator.clipboard?.writeText(code)
    setCopied(code)
    setTimeout(() => setCopied(null), 1500)
  }

  return (
    <>
      <div>
        <h2 className="text-lg font-black tracking-tight">Marketing</h2>
        <p className="text-xs text-gray-500">Banners, discount codes and campaign manager.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <Card className="p-6">
          <SectionTitle icon="fa-solid fa-images" tint="bg-[#baf120]/15 text-[#baf120]" title="Promotional banners" action={<button className="text-xs font-bold text-[#baf120] hover:underline">+ New banner</button>} />
          <div className="space-y-3">
            {bannerList.map((b) => (
              <div key={b.id} className={`flex items-center justify-between gap-3 rounded-xl border p-4 transition-colors ${b.active ? 'bg-white/5 border-white/10' : 'bg-transparent border-white/5 opacity-60'}`}>
                <div className="min-w-0">
                  <p className="text-sm font-bold truncate">{b.title}</p>
                  <p className="text-[11px] text-gray-500">{b.placement} · {b.views} views · CTR {b.ctr}</p>
                </div>
                <Toggle on={b.active} onClick={() => toggleBanner(b.id)} label={`Toggle ${b.title}`} />
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <SectionTitle icon="fa-solid fa-tags" tint="bg-sky-500/15 text-sky-400" title="Discount codes" action={<button className="text-xs font-bold text-[#baf120] hover:underline">+ Create code</button>} />
          <div className="space-y-3">
            {codes.map((c) => (
              <div key={c.code} className="flex items-center justify-between gap-3 rounded-xl bg-white/5 border border-white/10 p-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-black text-[#baf120]">{c.code}</span>
                    <button onClick={() => copy(c.code)} className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-[#baf120] hover:border-[#baf120] flex items-center justify-center transition-colors" aria-label="Copy code">
                      <i className={`fa-solid text-[10px] ${copied === c.code ? 'fa-check' : 'fa-copy'}`}></i>
                    </button>
                  </div>
                  <p className="text-[11px] text-gray-500">{c.value} · {c.usage} uses</p>
                </div>
                <StatusBadge status={c.status} />
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <div className="p-6 pb-0">
          <SectionTitle icon="fa-solid fa-bullhorn" tint="bg-violet-500/15 text-violet-400" title="Campaign manager" action={<button className="text-xs font-bold text-[#baf120] hover:underline">+ New campaign</button>} />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className={thCls}>Campaign</th>
                <th className={thCls}>Channel</th>
                <th className={thCls}>Clicks</th>
                <th className={thCls}>Impressions</th>
                <th className={thCls}>CTR</th>
                <th className={thCls}>Status</th>
              </tr>
            </thead>
            <tbody>
              {campaigns.map((c) => (
                <tr key={c.name} className="border-b border-white/5 last:border-0 hover:bg-white/[0.03] transition-colors">
                  <td className={`${tdCls} font-bold text-white`}>{c.name}</td>
                  <td className={`${tdCls} text-gray-400`}>{c.channel}</td>
                  <td className={`${tdCls} text-gray-300`}>{c.clicks}</td>
                  <td className={`${tdCls} text-gray-300`}>{c.impressions}</td>
                  <td className={`${tdCls} text-gray-300`}>{((parseFloat(c.clicks.replace(',', '')) / parseFloat(c.impressions.replace(',', ''))) * 100).toFixed(1)}%</td>
                  <td className={tdCls}>
                    <StatusBadge status={c.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  )
}

function AnalyticsView() {
  const maxFunnel = funnel[0].value
  return (
    <>
      <div>
        <h2 className="text-lg font-black tracking-tight">Analytics</h2>
        <p className="text-xs text-gray-500">Traffic, views and conversion metrics in detail.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {trafficCards.map((c) => (
          <Card key={c.label} className="p-5 hover:border-white/20 transition-colors">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl ${c.tint} flex items-center justify-center`}>
                <i className={`${c.icon} text-sm`}></i>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-green-400">
                <i className="fa-solid fa-arrow-trend-up text-[10px]"></i>
                {c.delta}
              </span>
            </div>
            <p className="text-2xl font-black tracking-tight">{c.value}</p>
            <p className="text-xs text-gray-500 mt-1 mb-3">{c.label}</p>
            <Sparkline data={c.spark} />
          </Card>
        ))}
      </div>

      <section className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <Card className="p-6">
          <SectionTitle icon="fa-solid fa-filter" tint="bg-[#baf120]/15 text-[#baf120]" title="Conversion funnel" />
          <div className="space-y-4">
            {funnel.map((f, i) => {
              const pct = Math.round((f.value / maxFunnel) * 100)
              const stepPct = i === 0 ? 100 : Math.round((f.value / funnel[i - 1].value) * 100)
              return (
                <div key={f.label}>
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <span className="text-gray-400">{f.label}</span>
                    <span className="font-bold text-white">{f.value.toLocaleString()}</span>
                  </div>
                  <div className="h-2.5 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#7a9e14] to-[#baf120] rounded-full" style={{ width: `${pct}%` }}></div>
                  </div>
                  <p className="text-[11px] text-gray-500 mt-1">{i === 0 ? '100% of visitors' : `${stepPct}% of ${funnel[i - 1].label.toLowerCase()}`}</p>
                </div>
              )
            })}
          </div>
        </Card>

        <Card className="p-6">
          <SectionTitle icon="fa-solid fa-bullseye" tint="bg-sky-500/15 text-sky-400" title="Referral sources" />
          <div className="space-y-4">
            {sources.map((s) => (
              <div key={s.name} className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#baf120] shrink-0">
                  <i className={`${s.icon} text-sm`}></i>
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <span className="text-gray-300 truncate">{s.name}</span>
                    <span className="font-bold text-white">{s.sessions}</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-[#baf120] rounded-full" style={{ width: `${s.pct * 2.6}%` }}></div>
                  </div>
                </div>
                <span className="text-xs font-bold text-gray-500 w-10 text-right">{s.pct}%</span>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </>
  )
}

function IntegrationsView() {
  const [apps, setApps] = useState(integrationApps)
  const [apiKey, setApiKey] = useState('ep_live_9f2b4c1d8e7a6b5c4d3e2f1a')
  const [revealKey, setRevealKey] = useState(false)
  const toggleApp = (name) => setApps((prev) => prev.map((a) => (a.name === name ? { ...a, connected: !a.connected } : a)))
  const regenerate = () => {
    const chars = 'abcdef0123456789'
    const rand = Array.from({ length: 24 }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
    setApiKey(`ep_live_${rand}`)
    setRevealKey(true)
  }

  return (
    <>
      <div>
        <h2 className="text-lg font-black tracking-tight">Integrations</h2>
        <p className="text-xs text-gray-500">Connected apps and API configuration.</p>
      </div>

      <Card className="p-6">
        <SectionTitle icon="fa-solid fa-plug" tint="bg-[#baf120]/15 text-[#baf120]" title="Connected applications" />
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {apps.map((a) => (
            <div key={a.name} className="rounded-xl bg-white/5 border border-white/10 p-4 flex items-center justify-between gap-3 hover:border-white/20 transition-colors">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-lg text-[#baf120] shrink-0">
                  <i className={a.icon}></i>
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold truncate">{a.name}</p>
                  <p className="text-[11px] text-gray-500 truncate">{a.desc}</p>
                </div>
              </div>
              <Toggle on={a.connected} onClick={() => toggleApp(a.name)} label={`Toggle ${a.name}`} />
            </div>
          ))}
        </div>
      </Card>

      <section className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <Card className="p-6">
          <SectionTitle icon="fa-solid fa-key" tint="bg-amber-500/15 text-amber-400" title="API key" action={<button onClick={regenerate} className="text-xs font-bold text-[#baf120] hover:underline"><i className="fa-solid fa-rotate text-[10px]"></i> Regenerate</button>} />
          <div className="flex items-center gap-2">
            <code className="flex-1 rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-xs font-mono text-gray-300 truncate">
              {revealKey ? apiKey : `${apiKey.slice(0, 10)}••••••••••${apiKey.slice(-6)}`}
            </code>
            <button onClick={() => setRevealKey((v) => !v)} className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-[#baf120] hover:border-[#baf120] flex items-center justify-center transition-colors" aria-label="Toggle key">
              <i className={`fa-solid ${revealKey ? 'fa-eye-slash' : 'fa-eye'}`}></i>
            </button>
          </div>
          <p className="text-[11px] text-gray-500 mt-2.5">Use this key to authenticate API requests from your external services.</p>
        </Card>

        <Card className="p-6">
          <SectionTitle icon="fa-solid fa-paper-plane" tint="bg-sky-500/15 text-sky-400" title="Webhooks" action={<button className="text-xs font-bold text-[#baf120] hover:underline">+ Add webhook</button>} />
          <div className="space-y-3">
            {webhooks.map((w) => (
              <div key={w.event} className="flex items-center justify-between gap-3 rounded-xl bg-white/5 border border-white/10 px-4 py-3">
                <div className="min-w-0">
                  <p className="font-mono text-sm font-black text-[#baf120]">{w.event}</p>
                  <p className="text-[11px] text-gray-500 truncate">{w.url}</p>
                </div>
                <StatusBadge status={w.status === 'Active' ? 'Active' : 'Inactive'} />
              </div>
            ))}
          </div>
        </Card>
      </section>
    </>
  )
}

function SalesChannelsView() {
  const [storeEnabled, setStoreEnabled] = useState(true)
  const [channels, setChannels] = useState(channelsData)
  const toggleChannel = (name) => setChannels((prev) => prev.map((c) => (c.name === name ? { ...c, status: c.status === 'Connected' ? 'Disconnected' : 'Connected', desc: c.status === 'Connected' ? 'Not connected' : 'Syncing…' } : c)))

  return (
    <>
      <div>
        <h2 className="text-lg font-black tracking-tight">Sales Channels</h2>
        <p className="text-xs text-gray-500">Your online store and connected sales platforms.</p>
      </div>

      <Card className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-11 h-11 rounded-xl bg-[#baf120]/15 text-[#baf120] flex items-center justify-center text-lg">
              <i className="fa-solid fa-globe"></i>
            </span>
            <div>
              <p className="font-black text-white">Online Store</p>
              <p className="text-xs text-gray-500">echopride.com — {storeEnabled ? 'live & accepting orders' : 'paused'}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className={`w-2 h-2 rounded-full ${storeEnabled ? 'bg-[#baf120] animate-pulse' : 'bg-rose-500'}`}></span>
            <Toggle on={storeEnabled} onClick={() => setStoreEnabled((v) => !v)} label="Toggle online store" />
            <button className="inline-flex items-center gap-2 bg-white/5 border border-white/10 hover:border-[#baf120] text-xs font-bold text-gray-300 hover:text-white rounded-xl px-4 py-2.5 transition-colors">
              <i className="fa-solid fa-arrow-up-right-from-square text-[11px]"></i>
              Visit store
            </button>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {channels.map((c) => (
          <Card key={c.name} className="p-5 flex items-center justify-between gap-3 hover:border-white/20 transition-colors">
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-lg text-[#baf120] shrink-0">
                <i className={c.icon}></i>
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold truncate">{c.name}</p>
                <p className="text-[11px] text-gray-500 truncate">{c.desc}</p>
              </div>
            </div>
            <Toggle on={c.status === 'Connected'} onClick={() => toggleChannel(c.name)} label={`Toggle ${c.name}`} />
          </Card>
        ))}
      </div>
    </>
  )
}

function SettingsView() {
  const [profile, setProfile] = useState({ name: 'Jenny Wilson', email: 'jenny@echopride.com', role: 'Store Owner' })
  const [store, setStore] = useState({ name: 'EchoPride Store', currency: 'USD ($)', timezone: 'America/New_York' })
  const [saved, setSaved] = useState(null)

  const saveAll = () => {
    setSaved('Settings saved successfully.')
    setTimeout(() => setSaved(null), 2500)
  }

  return (
    <>
      {saved && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl border border-[#baf120]/40 bg-[#0d1117] px-4 py-3 text-sm font-bold text-[#baf120] shadow-xl">
          <i className="fa-solid fa-circle-check"></i>
          {saved}
        </div>
      )}

      <div>
        <h2 className="text-lg font-black tracking-tight">Settings</h2>
        <p className="text-xs text-gray-500">Profile settings and store configuration.</p>
      </div>

      <section className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <Card className="p-6">
          <SectionTitle icon="fa-solid fa-user-gear" tint="bg-[#baf120]/15 text-[#baf120]" title="Admin profile" />
          <div className="flex items-center gap-4 mb-5">
            <span className="w-16 h-16 rounded-full bg-[#baf120] text-black flex items-center justify-center text-xl font-black">JW</span>
            <div className="flex-1">
              <p className="text-sm font-bold text-white">Profile photo</p>
              <p className="text-xs text-gray-500">PNG or JPG, max 2MB.</p>
              <button className="mt-2 text-xs font-bold text-gray-300 border border-white/10 hover:border-[#baf120] rounded-xl px-4 py-2 transition-colors">
                Change photo
              </button>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <label className={labelCls}>Full name</label>
              <input value={profile.name} onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Email address</label>
              <input value={profile.email} onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Role</label>
              <input value={profile.role} onChange={(e) => setProfile((p) => ({ ...p, role: e.target.value }))} className={inputCls} />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <SectionTitle icon="fa-solid fa-store" tint="bg-sky-500/15 text-sky-400" title="Store configuration" />
          <div className="space-y-4">
            <div>
              <label className={labelCls}>Store name</label>
              <input value={store.name} onChange={(e) => setStore((s) => ({ ...s, name: e.target.value }))} className={inputCls} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Currency</label>
                <select value={store.currency} onChange={(e) => setStore((s) => ({ ...s, currency: e.target.value }))} className={inputCls}>
                  {['USD ($)', 'EUR (€)', 'GBP (£)', 'PKR (₨)'].map((c) => (
                    <option key={c} value={c} className="bg-[#0d1117]">{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelCls}>Timezone</label>
                <select value={store.timezone} onChange={(e) => setStore((s) => ({ ...s, timezone: e.target.value }))} className={inputCls}>
                  {['America/New_York', 'Europe/London', 'Asia/Karachi', 'Asia/Dubai'].map((t) => (
                    <option key={t} value={t} className="bg-[#0d1117]">{t}</option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className={labelCls}>Store description</label>
              <textarea rows="3" placeholder="Describe your store…" className={inputCls}></textarea>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-white/5 border border-white/10 px-4 py-3">
              <div>
                <p className="text-sm font-bold">Free plan</p>
                <p className="text-[11px] text-gray-500">Includes up to 200 products</p>
              </div>
              <button className="text-xs font-black uppercase tracking-wider bg-[#baf120] text-black hover:bg-[#a6e216] rounded-lg px-4 py-2 transition-colors">
                Upgrade
              </button>
            </div>
          </div>
        </Card>
      </section>

      <div className="flex items-center justify-end gap-2">
        <button className="px-4 py-2.5 rounded-xl text-sm font-bold text-gray-400 border border-white/10 hover:text-white hover:border-white/20 transition-colors">
          Cancel
        </button>
        <button onClick={saveAll} className="px-5 py-2.5 rounded-xl text-sm font-black bg-[#baf120] text-black hover:bg-[#a6e216] transition-colors">
          Save changes
        </button>
      </div>
    </>
  )
}

/* ============================ MAIN ============================ */

export default function Admin() {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const [collapsed, setCollapsed] = useState(false)
  const [view, setView] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/admin/login', { replace: true })
  }

  const meta = viewMeta[view]

  return (
    <div className="flex h-screen overflow-hidden bg-[#0a0e14] text-white font-sans antialiased">
      {/* ---------- Sidebar ---------- */}
      <aside className={`hidden lg:flex shrink-0 flex-col border-r border-white/10 bg-[#0d1117] transition-all duration-300 ${collapsed ? 'w-[76px]' : 'w-64'}`}>
        <div className="flex items-center gap-3 px-4 h-16 border-b border-white/10 shrink-0">
          {!collapsed && (
            <Link to="/" className="text-lg font-black tracking-tight whitespace-nowrap">
              Echo<span className="text-[#baf120]">Pride</span>
            </Link>
          )}
          {!collapsed && <span className="text-[9px] font-black uppercase tracking-widest bg-[#baf120] text-black px-2 py-0.5 rounded">Admin</span>}
          {collapsed && (
            <span className="mx-auto text-lg font-black">
              E<span className="text-[#baf120]">P</span>
            </span>
          )}
          <button
            onClick={() => setCollapsed((v) => !v)}
            className="ml-auto w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-[#baf120] transition-colors"
            aria-label="Toggle sidebar"
          >
            <i className={`fa-solid ${collapsed ? 'fa-chevron-right' : 'fa-chevron-left'} text-xs`}></i>
          </button>
        </div>

        <div className={`px-3 py-4 border-b border-white/10 shrink-0 ${collapsed ? '' : 'px-4'}`}>
          {collapsed ? (
            <div className="w-9 h-9 mx-auto rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#baf120]">
              <i className="fa-solid fa-magnifying-glass text-xs"></i>
            </div>
          ) : (
            <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 focus-within:border-[#baf120] transition-colors">
              <i className="fa-solid fa-magnifying-glass text-gray-500 text-xs"></i>
              <input type="text" placeholder="Search…" className="flex-1 bg-transparent text-sm text-white placeholder-gray-500 focus:outline-none" />
            </div>
          )}
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
          {menuGroups.map((group) => (
            <div key={group.label}>
              {!collapsed && <p className="px-2 mb-2 text-[10px] font-black uppercase tracking-widest text-gray-600">{group.label}</p>}
              <div className="space-y-1">
                {group.items.map((item) => (
                  <button
                    key={item.key}
                    title={item.label}
                    onClick={() => {
                      setView(item.key)
                      setMenuOpen(false)
                    }}
                    className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all ${
                      view === item.key ? 'bg-[#baf120] text-black shadow-lg shadow-[#baf120]/10' : 'text-gray-400 hover:text-white hover:bg-white/5'
                    } ${collapsed ? 'justify-center px-0' : ''}`}
                  >
                    <i className={`${item.icon} text-sm w-5 text-center shrink-0`}></i>
                    {!collapsed && <span className="truncate">{item.label}</span>}
                    {!collapsed && view === item.key && <i className="fa-solid fa-chevron-right text-[10px] ml-auto"></i>}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className={`border-t border-white/10 p-3 ${collapsed ? 'px-2' : ''}`}>
          <div className={`flex items-center gap-3 rounded-xl p-2.5 bg-white/5 border border-white/10 ${collapsed ? 'justify-center p-0 border-0 bg-transparent' : ''}`}>
            <div className="w-9 h-9 rounded-full bg-[#baf120] text-black flex items-center justify-center text-xs font-black shrink-0">JW</div>
            {!collapsed && (
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold truncate">Jenny Wilson</p>
                <p className="text-[11px] text-gray-500 truncate">Store Owner</p>
              </div>
            )}
          </div>
          {!collapsed && (
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  setView('settings')
                  setMenuOpen(false)
                }}
                className={`flex items-center justify-center gap-1.5 text-xs font-bold border rounded-xl px-2 py-2.5 transition-colors ${
                  view === 'settings' ? 'text-black bg-[#baf120] border-[#baf120]' : 'text-gray-400 hover:text-white border-white/10 hover:border-[#baf120]'
                }`}
              >
                <i className="fa-solid fa-gear text-[11px]"></i>
                Settings
              </button>
              <button onClick={handleLogout} className="flex items-center justify-center gap-1.5 text-xs font-bold text-gray-400 hover:text-rose-400 border border-white/10 hover:border-rose-500 rounded-xl px-2 py-2.5 transition-colors">
                <i className="fa-solid fa-arrow-right-from-bracket text-[11px]"></i>
                Log out
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* ---------- Mobile Drawer & Backdrop ---------- */}
      <div className={`fixed inset-0 z-50 lg:hidden ${menuOpen ? '' : 'pointer-events-none'}`}>
        <div
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${menuOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setMenuOpen(false)}
        ></div>
        <aside
          className={`absolute inset-y-0 left-0 w-72 max-w-[85vw] bg-[#0d1117] border-r border-white/10 flex flex-col shadow-2xl transition-transform duration-300 ${
            menuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex items-center gap-3 px-4 h-16 border-b border-white/10 shrink-0">
            <Link to="/" className="text-lg font-black tracking-tight whitespace-nowrap">
              Echo<span className="text-[#baf120]">Pride</span>
            </Link>
            <span className="text-[9px] font-black uppercase tracking-widest bg-[#baf120] text-black px-2 py-0.5 rounded">Admin</span>
            <button
              onClick={() => setMenuOpen(false)}
              className="ml-auto w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-rose-500 transition-colors"
              aria-label="Close menu"
            >
              <i className="fa-solid fa-xmark text-xs"></i>
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
            {menuGroups.map((group) => (
              <div key={group.label}>
                <p className="px-2 mb-2 text-[10px] font-black uppercase tracking-widest text-gray-600">{group.label}</p>
                <div className="space-y-1">
                  {group.items.map((item) => (
                    <button
                      key={item.key}
                      onClick={() => {
                        setView(item.key)
                        setMenuOpen(false)
                      }}
                      className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all ${
                        view === item.key
                          ? 'bg-[#baf120] text-black shadow-lg shadow-[#baf120]/10'
                          : 'text-gray-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <i className={`${item.icon} text-sm w-5 text-center shrink-0`}></i>
                      <span className="truncate">{item.label}</span>
                      {view === item.key && <i className="fa-solid fa-chevron-right text-[10px] ml-auto"></i>}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </nav>

          <div className="border-t border-white/10 p-3">
            <div className="flex items-center gap-3 rounded-xl p-2.5 bg-white/5 border border-white/10">
              <div className="w-9 h-9 rounded-full bg-[#baf120] text-black flex items-center justify-center text-xs font-black shrink-0">JW</div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold truncate">Jenny Wilson</p>
                <p className="text-[11px] text-gray-500 truncate">Store Owner</p>
              </div>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  setView('settings')
                  setMenuOpen(false)
                }}
                className={`flex items-center justify-center gap-1.5 text-xs font-bold border rounded-xl px-2 py-2.5 transition-colors ${
                  view === 'settings' ? 'text-black bg-[#baf120] border-[#baf120]' : 'text-gray-400 hover:text-white border-white/10 hover:border-[#baf120]'
                }`}
              >
                <i className="fa-solid fa-gear text-[11px]"></i>
                Settings
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center justify-center gap-1.5 text-xs font-bold text-gray-400 hover:text-rose-400 border border-white/10 hover:border-rose-500 rounded-xl px-2 py-2.5 transition-colors"
              >
                <i className="fa-solid fa-arrow-right-from-bracket text-[11px]"></i>
                Log out
              </button>
            </div>
          </div>
        </aside>
      </div>

      {/* ---------- Main ---------- */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="shrink-0 border-b border-white/10 bg-[#0d1117]/80 backdrop-blur px-5 md:px-8 py-4 flex flex-wrap items-center gap-x-4 gap-y-3">
          <button onClick={() => setMenuOpen((v) => !v)} className="lg:hidden w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-300" aria-label="Menu">
            <i className="fa-solid fa-bars"></i>
          </button>
          <div className="flex-1 min-w-[200px] space-y-1">
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 leading-none">Echo Pride Admin · {meta.crumb}</p>
            <h1 className="text-lg md:text-xl font-black tracking-tight leading-tight">
              Hello, <span className="text-[#baf120]">Jenny Wilson!</span>
            </h1>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <button className="relative w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:border-[#baf120] transition-colors" aria-label="Notifications">
              <i className="fa-solid fa-bell"></i>
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500"></span>
            </button>
            <Link to="/" className="inline-flex items-center justify-center gap-2 h-9 bg-[#baf120] hover:bg-[#a6e216] text-black font-bold text-xs uppercase tracking-widest px-5 rounded-xl transition-colors">
              <i className="fa-solid fa-arrow-up-right-from-square text-[11px]"></i>
              Open Site
            </Link>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-5 md:p-8 space-y-6">
          {view === 'home' && <HomeView go={setView} />}
          {view === 'catalog' && <CatalogView />}
          {view === 'finances' && <FinancesView />}
          {view === 'customers' && <CustomersView />}
          {view === 'marketing' && <MarketingView />}
          {view === 'analytics' && <AnalyticsView />}
          {view === 'integrations' && <IntegrationsView />}
          {view === 'channels' && <SalesChannelsView />}
          {view === 'settings' && <SettingsView />}

          <footer className="pt-2 pb-6 text-center">
            <Link to="/" className="inline-flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-[#baf120] transition-colors">
              <i className="fa-solid fa-arrow-left text-[10px]"></i>
              Back to Echo Pride site
            </Link>
          </footer>
        </main>
      </div>
    </div>
  )
}
