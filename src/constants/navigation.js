export const navSections = [
  {
    label: 'Home',
    items: [
      { label: 'Director Dashboard', to: '/director/dashboard', roles: ['director'], icon: 'dashboard' },
      { label: 'Metrics', to: '/metrics', roles: ['director'], icon: 'spark' },
      { label: 'Coach Calendar', to: '/coach/calendar', roles: ['coach'], icon: 'calendar' },
      { label: 'Parent Home', to: '/parent/home', roles: ['parent'], icon: 'home' },
    ],
  },
  {
    label: 'Operations',
    items: [
      { label: 'Messages', to: '/messages/inbox', roles: ['director', 'coach', 'parent'], icon: 'message' },
      { label: 'Forms', to: '/forms', roles: ['director', 'coach'], icon: 'forms' },
      { label: 'Teams', to: '/teams', roles: ['director', 'coach'], icon: 'teams' },
      { label: 'Registrations', to: '/registrations', roles: ['director'], icon: 'clipboard' },
      { label: 'Payments', to: '/payments', roles: ['director', 'parent'], icon: 'payments' },
      { label: 'Scheduling', to: '/scheduling', roles: ['director', 'coach'], icon: 'schedule' },
    ],
  },
  {
    label: 'Account',
    items: [
      { label: 'Profile', to: '/settings/profile', roles: ['director', 'coach', 'parent'], icon: 'settings' },
      { label: 'Styleguide', to: '/styleguide', roles: ['director', 'coach', 'parent'], icon: 'spark' },
    ],
  },
]

