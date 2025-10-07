export const mockAnalyticsData = {
  revenue: {
    current: 45231,
    change: 12.5,
    data: [
      { month: "Jan", value: 32000 },
      { month: "Feb", value: 35000 },
      { month: "Mar", value: 38000 },
      { month: "Apr", value: 42000 },
      { month: "May", value: 45231 },
    ],
  },
  activeUsers: {
    current: 2845,
    change: 8.2,
    data: [
      { month: "Jan", value: 2100 },
      { month: "Feb", value: 2300 },
      { month: "Mar", value: 2500 },
      { month: "Apr", value: 2650 },
      { month: "May", value: 2845 },
    ],
  },
  sessions: {
    current: 12453,
    change: -3.1,
    data: [
      { month: "Jan", value: 11000 },
      { month: "Feb", value: 12500 },
      { month: "Mar", value: 13200 },
      { month: "Apr", value: 12800 },
      { month: "May", value: 12453 },
    ],
  },
  conversionRate: {
    current: 3.24,
    change: 5.7,
    data: [
      { month: "Jan", value: 2.8 },
      { month: "Feb", value: 2.9 },
      { month: "Mar", value: 3.1 },
      { month: "Apr", value: 3.0 },
      { month: "May", value: 3.24 },
    ],
  },
}

export const recentActivity = [
  {
    id: 1,
    user: "Sarah Chen",
    action: "completed checkout",
    time: "2 minutes ago",
    value: "$299",
  },
  {
    id: 2,
    user: "Michael Rodriguez",
    action: "signed up",
    time: "15 minutes ago",
    value: "Pro Plan",
  },
  {
    id: 3,
    user: "Emily Watson",
    action: "upgraded plan",
    time: "1 hour ago",
    value: "$99",
  },
  {
    id: 4,
    user: "James Kim",
    action: "completed checkout",
    time: "2 hours ago",
    value: "$149",
  },
  {
    id: 5,
    user: "Lisa Anderson",
    action: "signed up",
    time: "3 hours ago",
    value: "Free Plan",
  },
]
