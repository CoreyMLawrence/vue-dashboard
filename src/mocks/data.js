const today = new Date()

const addDays = (date, days) => {
  const next = new Date(date)
  next.setDate(next.getDate() + days)
  return next
}

const setTime = (date, hours, minutes) => {
  const next = new Date(date)
  next.setHours(hours, minutes, 0, 0)
  return next
}

export const organizations = [
  {
    id: 'org-1',
    name: 'Summit Youth Athletics',
    season: 'Fall 2025',
    region: 'North Metro',
  },
]

export const roleUsers = {
  director: {
    id: 'user-director',
    name: 'Avery Parker',
    role: 'director',
    email: 'avery.parker@summityouth.org',
  },
  coach: {
    id: 'user-coach',
    name: 'Jordan Wells',
    role: 'coach',
    email: 'jordan.wells@summityouth.org',
  },
  parent: {
    id: 'user-parent',
    name: 'Riley Chen',
    role: 'parent',
    email: 'riley.chen@example.com',
  },
}

export const coaches = [
  { id: 'c1', name: 'Jordan Wells', role: 'Head Coach', email: 'jordan.wells@summityouth.org' },
  { id: 'c2', name: 'Samira Holt', role: 'Assistant Coach', email: 'samira.holt@summityouth.org' },
  { id: 'c3', name: 'Miles Ortega', role: 'Head Coach', email: 'miles.ortega@summityouth.org' },
  { id: 'c4', name: 'Priya Shah', role: 'Assistant Coach', email: 'priya.shah@summityouth.org' },
  { id: 'c5', name: 'Elliot Cruz', role: 'Head Coach', email: 'elliot.cruz@summityouth.org' },
  { id: 'c6', name: 'Noah Bryant', role: 'Assistant Coach', email: 'noah.bryant@summityouth.org' },
]

export const teams = [
  {
    id: 't1',
    name: 'Northside Eagles',
    level: 'U12 Premier',
    division: 'West',
    coachIds: ['c1', 'c2'],
    seasonPlanId: 'sp1',
    practicePlanId: 'pp1',
    nextGameId: 'e5',
    lastResult: 'W 3-1 vs Eastgate',
  },
  {
    id: 't2',
    name: 'Harbor Hawks',
    level: 'U10 Select',
    division: 'Central',
    coachIds: ['c3', 'c4'],
    seasonPlanId: 'sp2',
    practicePlanId: 'pp2',
    nextGameId: 'e7',
    lastResult: 'L 1-2 vs Ridgeview',
  },
  {
    id: 't3',
    name: 'River City Rockets',
    level: 'U14 Academy',
    division: 'East',
    coachIds: ['c5', 'c6'],
    seasonPlanId: 'sp3',
    practicePlanId: 'pp3',
    nextGameId: 'e9',
    lastResult: 'W 2-0 vs Midtown',
  },
]

export const parents = [
  { id: 'pr1', name: 'Morgan Blake', phone: '555-118-2200', email: 'morgan.blake@example.com' },
  { id: 'pr2', name: 'Jamie Rowe', phone: '555-331-4472', email: 'jamie.rowe@example.com' },
  { id: 'pr3', name: 'Cameron Diaz', phone: '555-441-8891', email: 'cameron.diaz@example.com' },
  { id: 'pr4', name: 'Taylor Kim', phone: '555-219-5534', email: 'taylor.kim@example.com' },
  { id: 'pr5', name: 'Peyton Hall', phone: '555-773-9901', email: 'peyton.hall@example.com' },
  { id: 'pr6', name: 'Reese Patel', phone: '555-611-8890', email: 'reese.patel@example.com' },
  { id: 'pr7', name: 'Aria Bell', phone: '555-902-1187', email: 'aria.bell@example.com' },
  { id: 'pr8', name: 'Logan Diaz', phone: '555-300-7721', email: 'logan.diaz@example.com' },
]

const firstNames = [
  'Alex', 'Bri', 'Casey', 'Dakota', 'Emerson', 'Finley', 'Gray', 'Harper', 'Indie', 'Jordan',
  'Kai', 'Logan', 'Micah', 'Nico', 'Oakley', 'Parker', 'Quinn', 'Riley', 'Sawyer', 'Tatum',
]
const lastNames = [
  'Brooks', 'Chen', 'Diaz', 'Evans', 'Foster', 'Garcia', 'Hughes', 'Irwin', 'Jensen', 'Khan',
  'Lopez', 'Mitchell', 'Nguyen', 'Ortiz', 'Patel', 'Quincy', 'Reed', 'Santos', 'Turner', 'Vasquez',
]
const positions = ['GK', 'DEF', 'MID', 'FWD']

export const players = Array.from({ length: 30 }, (_, index) => {
  const team = teams[index % teams.length]
  return {
    id: `p${index + 1}`,
    name: `${firstNames[index % firstNames.length]} ${lastNames[index % lastNames.length]}`,
    teamId: team.id,
    position: positions[index % positions.length],
    jersey: 3 + index,
    parentId: parents[index % parents.length].id,
    status: index % 8 === 0 ? 'injury' : 'active',
  }
})

export const locations = [
  { id: 'l1', name: 'Summit Field A', address: '12 Ridge Ave' },
  { id: 'l2', name: 'Summit Field B', address: '14 Ridge Ave' },
  { id: 'l3', name: 'Harbor Sportsplex', address: '88 Marina Blvd' },
  { id: 'l4', name: 'River City Dome', address: '210 River Way' },
]

export const events = [
  {
    id: 'e1',
    title: 'Eagles Training',
    type: 'practice',
    teamId: 't1',
    locationId: 'l1',
    start: setTime(addDays(today, 0), 16, 0).toISOString(),
    end: setTime(addDays(today, 0), 17, 30).toISOString(),
  },
  {
    id: 'e2',
    title: 'Hawks Training',
    type: 'practice',
    teamId: 't2',
    locationId: 'l2',
    start: setTime(addDays(today, 1), 17, 0).toISOString(),
    end: setTime(addDays(today, 1), 18, 30).toISOString(),
  },
  {
    id: 'e3',
    title: 'Rockets Training',
    type: 'practice',
    teamId: 't3',
    locationId: 'l4',
    start: setTime(addDays(today, 2), 18, 0).toISOString(),
    end: setTime(addDays(today, 2), 19, 30).toISOString(),
  },
  {
    id: 'e4',
    title: 'Director Staff Sync',
    type: 'meeting',
    teamId: null,
    locationId: 'l3',
    start: setTime(addDays(today, 2), 13, 30).toISOString(),
    end: setTime(addDays(today, 2), 14, 30).toISOString(),
  },
  {
    id: 'e5',
    title: 'Eagles vs Eastgate',
    type: 'game',
    teamId: 't1',
    locationId: 'l1',
    start: setTime(addDays(today, 3), 10, 30).toISOString(),
    end: setTime(addDays(today, 3), 12, 0).toISOString(),
  },
  {
    id: 'e6',
    title: 'Goalkeeper Clinic',
    type: 'practice',
    teamId: 't1',
    locationId: 'l2',
    start: setTime(addDays(today, 4), 15, 0).toISOString(),
    end: setTime(addDays(today, 4), 16, 30).toISOString(),
  },
  {
    id: 'e7',
    title: 'Hawks vs Ridgeview',
    type: 'game',
    teamId: 't2',
    locationId: 'l3',
    start: setTime(addDays(today, 4), 9, 0).toISOString(),
    end: setTime(addDays(today, 4), 10, 30).toISOString(),
  },
  {
    id: 'e8',
    title: 'Rockets Video Review',
    type: 'meeting',
    teamId: 't3',
    locationId: 'l4',
    start: setTime(addDays(today, 5), 18, 0).toISOString(),
    end: setTime(addDays(today, 5), 19, 0).toISOString(),
  },
  {
    id: 'e9',
    title: 'Rockets vs Midtown',
    type: 'game',
    teamId: 't3',
    locationId: 'l4',
    start: setTime(addDays(today, 6), 11, 0).toISOString(),
    end: setTime(addDays(today, 6), 12, 30).toISOString(),
  },
  {
    id: 'e10',
    title: 'Family Q&A',
    type: 'meeting',
    teamId: null,
    locationId: 'l3',
    start: setTime(addDays(today, 6), 18, 0).toISOString(),
    end: setTime(addDays(today, 6), 19, 0).toISOString(),
  },
]

export const messageThreads = [
  {
    id: 'm1',
    subject: 'Tournament hotel block',
    teamId: 't1',
    tags: ['logistics', 'travel'],
    lastMessageAt: addDays(today, -1).toISOString(),
    unreadCount: 2,
    participants: ['Avery Parker', 'Morgan Blake', 'Jordan Wells'],
  },
  {
    id: 'm2',
    subject: 'Uniform sizing reminder',
    teamId: 't2',
    tags: ['gear'],
    lastMessageAt: addDays(today, -2).toISOString(),
    unreadCount: 0,
    participants: ['Samira Holt', 'Jamie Rowe'],
  },
  {
    id: 'm3',
    subject: 'Rain plan for Saturday',
    teamId: 't1',
    tags: ['weather', 'urgent'],
    lastMessageAt: addDays(today, -1).toISOString(),
    unreadCount: 5,
    participants: ['Jordan Wells', 'Avery Parker'],
  },
  {
    id: 'm4',
    subject: 'Need volunteer scorekeeper',
    teamId: 't3',
    tags: ['volunteer'],
    lastMessageAt: addDays(today, -3).toISOString(),
    unreadCount: 1,
    participants: ['Elliot Cruz', 'Taylor Kim'],
  },
  {
    id: 'm5',
    subject: 'Transportation waiver follow-up',
    teamId: 't2',
    tags: ['forms'],
    lastMessageAt: addDays(today, -4).toISOString(),
    unreadCount: 0,
    participants: ['Avery Parker', 'Peyton Hall'],
  },
  {
    id: 'm6',
    subject: 'Practice feedback form',
    teamId: 't3',
    tags: ['survey'],
    lastMessageAt: addDays(today, -5).toISOString(),
    unreadCount: 0,
    participants: ['Priya Shah', 'Aria Bell'],
  },
  {
    id: 'm7',
    subject: 'Assistant coach onboarding',
    teamId: null,
    tags: ['staff'],
    lastMessageAt: addDays(today, -1).toISOString(),
    unreadCount: 3,
    participants: ['Avery Parker', 'Noah Bryant'],
  },
  {
    id: 'm8',
    subject: 'Fundraiser kickoff',
    teamId: null,
    tags: ['finance'],
    lastMessageAt: addDays(today, -7).toISOString(),
    unreadCount: 0,
    participants: ['Avery Parker', 'Cameron Diaz'],
  },
]

export const messages = [
  {
    id: 'msg-1',
    threadId: 'm1',
    author: 'Jordan Wells',
    body: 'We have 16 rooms reserved at Harbor Inn. Please confirm by Friday.',
    createdAt: addDays(today, -2).toISOString(),
  },
  {
    id: 'msg-2',
    threadId: 'm1',
    author: 'Morgan Blake',
    body: 'Can we add two more double rooms for families?',
    createdAt: addDays(today, -1).toISOString(),
  },
  {
    id: 'msg-3',
    threadId: 'm1',
    author: 'Avery Parker',
    body: 'Yes, add them to the block and send the updated link.',
    createdAt: addDays(today, -1).toISOString(),
  },
  {
    id: 'msg-4',
    threadId: 'm3',
    author: 'Jordan Wells',
    body: 'If rain hits, we will shift to Summit Dome at 4 PM. Stay tuned.',
    createdAt: addDays(today, -1).toISOString(),
  },
  {
    id: 'msg-5',
    threadId: 'm7',
    author: 'Avery Parker',
    body: 'Welcome aboard! Please complete the background check form.',
    createdAt: addDays(today, -1).toISOString(),
  },
]

export const formTemplates = [
  { id: 'ft1', name: 'Medical Release', category: 'Safety', defaultDueDays: 3 },
  { id: 'ft2', name: 'Travel Permission', category: 'Travel', defaultDueDays: 7 },
  { id: 'ft3', name: 'Volunteer Signup', category: 'Operations', defaultDueDays: 5 },
]

export const formRequests = [
  {
    id: 'fr1',
    templateId: 'ft1',
    title: 'Fall Medical Release',
    status: 'sent',
    dueAt: addDays(today, 2).toISOString(),
    recipients: 24,
    responses: 18,
  },
  {
    id: 'fr2',
    templateId: 'ft2',
    title: 'Out-of-state travel',
    status: 'waiting',
    dueAt: addDays(today, 5).toISOString(),
    recipients: 18,
    responses: 6,
  },
  {
    id: 'fr3',
    templateId: 'ft3',
    title: 'Snack rotation signup',
    status: 'approved',
    dueAt: addDays(today, -1).toISOString(),
    recipients: 10,
    responses: 10,
  },
  {
    id: 'fr4',
    templateId: 'ft1',
    title: 'Concussion baseline',
    status: 'draft',
    dueAt: addDays(today, 4).toISOString(),
    recipients: 30,
    responses: 0,
  },
  {
    id: 'fr5',
    templateId: 'ft2',
    title: 'Tournament travel waiver',
    status: 'rejected',
    dueAt: addDays(today, -3).toISOString(),
    recipients: 22,
    responses: 19,
  },
]

export const registrations = [
  { id: 'r1', playerId: 'p1', status: 'invited', submittedAt: null },
  { id: 'r2', playerId: 'p2', status: 'started', submittedAt: null },
  { id: 'r3', playerId: 'p3', status: 'submitted', submittedAt: addDays(today, -3).toISOString() },
  { id: 'r4', playerId: 'p4', status: 'paid', submittedAt: addDays(today, -5).toISOString() },
  { id: 'r5', playerId: 'p5', status: 'submitted', submittedAt: addDays(today, -2).toISOString() },
  { id: 'r6', playerId: 'p6', status: 'started', submittedAt: null },
]

export const invoices = [
  { id: 'inv1', registrationId: 'r4', amount: 420, status: 'paid', dueAt: addDays(today, -10).toISOString() },
  { id: 'inv2', registrationId: 'r3', amount: 420, status: 'open', dueAt: addDays(today, 5).toISOString() },
  { id: 'inv3', registrationId: 'r5', amount: 420, status: 'overdue', dueAt: addDays(today, -2).toISOString() },
  { id: 'inv4', registrationId: 'r1', amount: 420, status: 'open', dueAt: addDays(today, 12).toISOString() },
  { id: 'inv5', registrationId: 'r2', amount: 420, status: 'overdue', dueAt: addDays(today, -1).toISOString() },
  { id: 'inv6', registrationId: 'r6', amount: 420, status: 'open', dueAt: addDays(today, 8).toISOString() },
]

export const payments = [
  { id: 'pay1', invoiceId: 'inv1', amount: 420, paidAt: addDays(today, -9).toISOString(), method: 'Card' },
  { id: 'pay2', invoiceId: 'inv2', amount: 200, paidAt: addDays(today, -1).toISOString(), method: 'Bank' },
  { id: 'pay3', invoiceId: 'inv3', amount: 180, paidAt: addDays(today, -6).toISOString(), method: 'Card' },
  { id: 'pay4', invoiceId: 'inv5', amount: 120, paidAt: addDays(today, -3).toISOString(), method: 'Cash' },
]

export const discountAidRequests = [
  { id: 'da1', registrationId: 'r3', status: 'review', amount: 120, notes: 'Sibling discount' },
  { id: 'da2', registrationId: 'r2', status: 'approved', amount: 200, notes: 'Needs-based' },
]

export const seasonPlans = [
  { id: 'sp1', teamId: 't1', name: 'Eagles Season Plan', completion: 72 },
  { id: 'sp2', teamId: 't2', name: 'Hawks Season Plan', completion: 58 },
  { id: 'sp3', teamId: 't3', name: 'Rockets Season Plan', completion: 64 },
]

export const practicePlans = [
  { id: 'pp1', teamId: 't1', name: 'Eagles Week 4', completion: 80 },
  { id: 'pp2', teamId: 't2', name: 'Hawks Week 4', completion: 45 },
  { id: 'pp3', teamId: 't3', name: 'Rockets Week 4', completion: 70 },
]

export const drills = [
  { id: 'd1', practicePlanId: 'pp1', name: 'Quick touch passing', duration: 15 },
  { id: 'd2', practicePlanId: 'pp1', name: 'Pressing lanes', duration: 20 },
  { id: 'd3', practicePlanId: 'pp2', name: '1v1 defensive stance', duration: 20 },
  { id: 'd4', practicePlanId: 'pp3', name: 'Fast break patterns', duration: 25 },
]

export const teamAccounts = [
  {
    id: 'ta1',
    teamId: 't1',
    budget: 7800,
    spent: 4200,
    reimbursements: 3,
  },
  {
    id: 'ta2',
    teamId: 't2',
    budget: 6200,
    spent: 3100,
    reimbursements: 1,
  },
  {
    id: 'ta3',
    teamId: 't3',
    budget: 8400,
    spent: 5100,
    reimbursements: 2,
  },
]

