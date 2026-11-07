import {
  createMemoryHistory,
  createRouter,
  createWebHistory,
  type RouteLocationNormalized,
  type RouteRecordNormalized
} from 'vue-router'
import LocaleView from '../views/LocaleView.vue'
import i18n from '../plugins/i18n'
import { userStore } from '@/stores/user'

const router = createRouter({
  history:
    typeof window !== 'undefined'
      ? createWebHistory(import.meta.env.BASE_URL)
      : createMemoryHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/:locale',
      component: LocaleView,
      meta: {
        title: '',
        metaTags: []
      },
      strict: false,
      children: [
        {
          path: '',
          name: 'Home',
          component: () => import('../views/HomeView.vue'),
          meta: {
            title: i18n.global.t('global@title_home'),
            metaTags: [
              {
                name: 'description',
                content: i18n.global.t('home@title')
              },
              {
                property: 'og:description',
                content: i18n.global.t('home@title')
              }
            ]
          }
        },
        {
          path: 'about',
          name: 'About',
          component: () => import('../views/AboutView.vue'),
          meta: {
            title: i18n.global.t('global@about_us'),
            metaTags: [
              {
                name: 'description',
                content: i18n.global.t('global@meta_description_about')
              },
              {
                property: 'og:description',
                content: i18n.global.t('global@meta_description_about')
              }
            ]
          }
        },
        {
          path: 'portfolio',
          name: 'Portfolio',
          component: () => import('../views/PortfolioView.vue'),
          meta: {
            title: i18n.global.t('global@title_portfolio'),
            metaTags: [
              {
                name: 'description',
                content: i18n.global.t('global@meta_description_portfolio')
              },
              {
                property: 'og:description',
                content: i18n.global.t('global@meta_description_portfolio')
              }
            ]
          }
        },
        {
          path: 'login',
          name: 'Login',
          component: () => import('../views/LoginView.vue'),
          meta: {
            title: i18n.global.t('global@title_login'),
            metaTags: [
              {
                name: 'description',
                content: i18n.global.t('global@meta_description_login')
              },
              {
                property: 'og:description',
                content: i18n.global.t('global@meta_description_login')
              },
              {
                name: 'robots',
                content: 'noindex'
              }
            ]
          }
        },
        {
          path: 'forgotPassword',
          name: 'ForgotPassword',
          meta: {
            title: i18n.global.t('global@title_forgot_password'),
            metaTags: [
              {
                name: 'description',
                content: i18n.global.t('global@meta_description_forgot_password')
              },
              {
                property: 'og:description',
                content: i18n.global.t('global@meta_description_forgot_password')
              },
              {
                name: 'robots',
                content: 'noindex'
              }
            ]
          },
          component: () => import('../views/ForgotPasswordView.vue')
        },
        {
          path: 'changePassword/:user/:token',
          name: 'ChangePassword',
          meta: {
            title: i18n.global.t('global@title_change_password'),
            metaTags: [
              {
                name: 'description',
                content: i18n.global.t('global@meta_description_change_password')
              },
              {
                property: 'og:description',
                content: i18n.global.t('global@meta_description_change_password')
              },
              {
                name: 'robots',
                content: 'noindex'
              }
            ],
            sitemap: { ignoreRoute: true }
          },
          component: () => import('../views/ChangePassword.vue')
        },
        {
          path: 'register',
          name: 'Register',
          meta: {
            title: i18n.global.t('global@title_register'),
            metaTags: [
              {
                name: 'description',
                content: i18n.global.t('global@meta_description_register')
              },
              {
                property: 'og:description',
                content: i18n.global.t('global@meta_description_register')
              },
              {
                name: 'robots',
                content: 'noindex'
              }
            ]
          },
          component: () => import('../views/RegisterView.vue')
        },
        {
          path: 'dashboard',
          name: 'Dashboard',
          meta: {
            title: i18n.global.t('global@title_dashboard'),
            metaTags: [
              {
                name: 'description',
                content: i18n.global.t('global@meta_description_dashboard')
              },
              {
                property: 'og:description',
                content: i18n.global.t('global@meta_description_dashboard')
              },
              {
                name: 'robots',
                content: 'noindex'
              }
            ],
            requiresAuth: true,
            sitemap: { ignoreRoute: true }
          },
          component: () => import('../views/DashboardView.vue')
        },
        {
          path: 'terms',
          name: 'Terms',
          meta: {
            title: i18n.global.t('global@terms_of_use'),
            metaTags: [
              {
                name: 'description',
                content: i18n.global.t('global@meta_description_terms')
              },
              {
                property: 'og:description',
                content: i18n.global.t('global@meta_description_terms')
              },
              {
                name: 'robots',
                content: 'noindex'
              }
            ],
            sitemap: { ignoreRoute: true }
          },
          component: () => import('../views/TermsView.vue')
        },
        {
          path: 'diagnostic',
          name: 'Diagnose',
          meta: {
            title: i18n.global.t('global@title_diagnose'),
            metaTags: [
              {
                name: 'description',
                content: i18n.global.t('global@meta_description_diagnose')
              },
              {
                property: 'og:description',
                content: i18n.global.t('global@meta_description_diagnose')
              }
            ]
          },
          component: () => import('../views/DiagnoseView.vue')
        },
        {
          path: 'diagnostic/:hostname',
          name: 'Domain Diagnostic',
          meta: {
            title: i18n.global.t('global@title_diagnose'),
            metaTags: [
              {
                name: 'description',
                content: i18n.global.t('global@meta_description_diagnose')
              },
              {
                property: 'og:description',
                content: i18n.global.t('global@meta_description_diagnose')
              }
            ],
            sitemap: {
              slugs: [{ hostname: 'blackdigital.fr' }]
            }
          },
          component: () => import('../views/DiagnosticDomainView.vue')
        },
        {
          path: 'setup/domain',
          name: 'DomainSearch',
          meta: {
            title: i18n.global.t('global@title_domain_search'),
            metaTags: [
              {
                name: 'description',
                content: i18n.global.t('global@meta_description_domain')
              },
              {
                property: 'og:description',
                content: i18n.global.t('global@meta_description_domain')
              }
            ],
            layout: 'conversion'
          },
          component: () => import('../views/setup/DomainSearch.vue')
        },
        {
          path: 'setup/creative',
          name: 'TemplateChoice',
          meta: {
            title: i18n.global.t('global@title_template_choice'),
            metaTags: [
              {
                name: 'description',
                content: i18n.global.t('global@meta_description_template')
              },
              {
                property: 'og:description',
                content: i18n.global.t('global@meta_description_template')
              }
            ],
            layout: 'conversion',
            sitemap: { ignoreRoute: true }
          },
          component: () => import('../views/setup/TemplateChoice.vue')
        },
        {
          path: 'setup/plan',
          name: 'PlanChoice',
          meta: {
            title: i18n.global.t('global@title_plan_choice'),
            metaTags: [
              {
                name: 'description',
                content: i18n.global.t('global@meta_description_plan')
              },
              {
                property: 'og:description',
                content: i18n.global.t('global@meta_description_plan')
              },
              {
                name: 'robots',
                content: 'noindex'
              }
            ],
            layout: 'conversion',
            sitemap: { ignoreRoute: true }
          },
          component: () => import('../views/setup/PlanChoice.vue')
        },
        {
          path: 'checkout',
          name: 'Checkout',
          meta: {
            title: i18n.global.t('global@title_checkout'),
            metaTags: [
              {
                name: 'description',
                content: i18n.global.t('global@meta_description_checkout')
              },
              {
                property: 'og:description',
                content: i18n.global.t('global@meta_description_checkout')
              },
              {
                name: 'robots',
                content: 'noindex'
              }
            ],
            layout: 'conversion',
            requiresAuth: true,
            sitemap: { ignoreRoute: true }
          },
          component: () => import('../views/CheckoutView.vue')
        },
        {
          path: 'setup/thankYou',
          name: 'ThankYou',
          meta: {
            title: i18n.global.t('global@title_thankyou'),
            metaTags: [
              {
                name: 'description',
                content: i18n.global.t('global@meta_description_thankyou')
              },
              {
                property: 'og:description',
                content: i18n.global.t('global@meta_description_thankyou')
              },
              {
                name: 'robots',
                content: 'noindex'
              }
            ],
            sitemap: { ignoreRoute: true }
          },
          component: () => import('../views/ThankYou.vue')
        },
        {
          path: ':notFound',
          name: 'NotFound',
          meta: {
            title: i18n.global.t('global@title_404'),
            metaTags: [
              {
                name: 'robots',
                content: 'noindex'
              }
            ],
            sitemap: { ignoreRoute: true }
          },
          component: () => import('../views/NotFound.vue')
        }
      ]
    }
  ]
})

router.beforeEach((to: RouteLocationNormalized) => {
  if (to.path === '/') return '/' + i18n.global.locale.value
  else if (!(to.path.startsWith('/en') || to.path.startsWith('/fr')))
    return '/' + i18n.global.locale.value + to.path

  document.title =
    (to.meta.title ?? ('Création de sites Internet écologiques en France' as string)) +
    ' - Black Digital'

  Array.from(document.querySelectorAll('[data-vue-router-controlled]')).map((el) =>
    el.parentNode?.removeChild(el)
  )

  const nearestWithMeta: RouteRecordNormalized | undefined = to.matched
    .slice()
    .reverse()
    .find((r) => r.meta && r.meta.metaTags)

  if (nearestWithMeta) {
    const metaTags = nearestWithMeta.meta.metaTags as Array<{
      [key: string]: string
    }>
    metaTags
      .map((tagDef) => {
        const tag = document.createElement('meta')
        Object.keys(tagDef).forEach((key) => {
          tag.setAttribute(key, tagDef[key])
        })

        tag.setAttribute('data-vue-router-controlled', '')

        return tag
      })
      .forEach((tag) => document.head.appendChild(tag))
  }

  if (to.matched.some((record) => record.meta.requiresAuth)) {
    const store = userStore()
    if (!store.isLoggedIn) {
      return {
        name: 'Login',
        query: { returnUrl: to.path },
        params: {
          locale: i18n.global.locale.value
        }
      }
    }
  }
})

export default router
