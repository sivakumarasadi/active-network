// Sample product data — replace with your real products
const products = [
  {
    id: 'p1',
    name: 'Active Router X100',
    price: 129.99,
    currency: 'USD',
    image: 'https://images.unsplash.com/photo-1587825141166-2a5d8e8f2cde?w=1200&q=80&auto=format&fit=crop',
    specs: {
      'Wi‑Fi': 'Dual-band 802.11ac',
      'Ports': '4x LAN, 1x WAN',
      'Throughput': 'AC1200',
      'Power': '12V DC',
    },
    short: 'Reliable small office router with easy setup.'
  },
  {
    id: 'p2',
    name: 'Active Switch S24',
    price: 249.0,
    currency: 'USD',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80&auto=format&fit=crop',
    specs: {
      'Ports': '24x Gigabit',
      'Management': 'Web UI / CLI',
      'PoE': 'Optional',
      'Warranty': '3 years'
    },
    short: 'Managed 24-port gigabit switch for enterprise networks.'
  },
  {
    id: 'p3',
    name: 'Active Access Point A200',
    price: 189.5,
    currency: 'USD',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&q=80&auto=format&fit=crop',
    specs: {
      'Standard': '802.11ac Wave 2',
      'MIMO': '4x4',
      'Coverage': 'Up to 200m²',
      'Mount': 'Ceiling/Wall'
    },
    short: 'High performance access point for dense environments.'
  }
]

export default products