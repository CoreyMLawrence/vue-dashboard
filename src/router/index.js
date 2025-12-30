import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import DirectorDashboard from '../views/DirectorDashboard.vue'
import CoachCalendar from '../views/CoachCalendar.vue'
import ParentHome from '../views/ParentHome.vue'
import MetricsView from '../views/MetricsView.vue'
import MessagesInbox from '../views/MessagesInbox.vue'
import FormsList from '../views/FormsList.vue'
import FormNewRequest from '../views/FormNewRequest.vue'
import TeamsList from '../views/TeamsList.vue'
import TeamDetail from '../views/TeamDetail.vue'
import RegistrationsList from '../views/RegistrationsList.vue'
import RegistrationDetail from '../views/RegistrationDetail.vue'
import PaymentsOverview from '../views/PaymentsOverview.vue'
import SchedulingView from '../views/SchedulingView.vue'
import ProfileSettings from '../views/ProfileSettings.vue'
import StyleguideView from '../views/StyleguideView.vue'
import NotFound from '../views/NotFound.vue'
import { useAuthStore } from '../stores/auth'

const routes = [
  {
    path: '/',
    redirect: '/login',
  },
  {
    path: '/login',
    name: 'login',
    component: LoginView,
    meta: { layout: 'auth', public: true },
  },
  {
    path: '/director/dashboard',
    name: 'director-dashboard',
    component: DirectorDashboard,
    meta: { roles: ['director'] },
  },
  {
    path: '/coach/calendar',
    name: 'coach-calendar',
    component: CoachCalendar,
    meta: { roles: ['coach'] },
  },
  {
    path: '/parent/home',
    name: 'parent-home',
    component: ParentHome,
    meta: { roles: ['parent'] },
  },
  {
    path: '/metrics',
    name: 'metrics',
    component: MetricsView,
    meta: { roles: ['director'] },
  },
  {
    path: '/messages/inbox',
    name: 'messages-inbox',
    component: MessagesInbox,
    meta: { roles: ['director', 'coach', 'parent'] },
  },
  {
    path: '/forms',
    name: 'forms-list',
    component: FormsList,
    meta: { roles: ['director', 'coach'] },
  },
  {
    path: '/forms/new-request',
    name: 'forms-new-request',
    component: FormNewRequest,
    meta: { roles: ['director', 'coach'] },
  },
  {
    path: '/teams',
    name: 'teams-list',
    component: TeamsList,
    meta: { roles: ['director', 'coach'] },
  },
  {
    path: '/teams/:id',
    name: 'team-detail',
    component: TeamDetail,
    meta: { roles: ['director', 'coach'] },
  },
  {
    path: '/registrations',
    name: 'registrations-list',
    component: RegistrationsList,
    meta: { roles: ['director'] },
  },
  {
    path: '/registrations/:id',
    name: 'registration-detail',
    component: RegistrationDetail,
    meta: { roles: ['director'] },
  },
  {
    path: '/payments',
    name: 'payments-overview',
    component: PaymentsOverview,
    meta: { roles: ['director', 'parent'] },
  },
  {
    path: '/scheduling',
    name: 'scheduling',
    component: SchedulingView,
    meta: { roles: ['director', 'coach'] },
  },
  {
    path: '/settings/profile',
    name: 'settings-profile',
    component: ProfileSettings,
    meta: { roles: ['director', 'coach', 'parent'] },
  },
  {
    path: '/styleguide',
    name: 'styleguide',
    component: StyleguideView,
    meta: { roles: ['director', 'coach', 'parent'] },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: NotFound,
    meta: { public: true, layout: 'auth' },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

router.beforeEach((to) => {
  const auth = useAuthStore()
  if (to.meta.public) {
    return true
  }
  if (!auth.isAuthenticated) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
  if (to.meta.roles && !to.meta.roles.includes(auth.role)) {
    return { name: auth.roleHomeName }
  }
  return true
})

export default router

