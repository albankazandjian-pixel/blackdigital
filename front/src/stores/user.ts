import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { useRoute, useRouter } from 'vue-router'
import { apiKey } from '@/types/injectionKeys'
import { injectStrict } from '@/helpers/injectStrict'

export const userStore = defineStore(
  'user',
  () => {
    const api = injectStrict(apiKey)
    const router = useRouter()
    const route = useRoute()

    const hasGivenConsent = ref<boolean | null>(null)
    const id = ref<string | null>(null)
    const firstName = ref<string | null>(null)
    const lastName = ref<string | null>(null)
    const company = ref<string | null>(null)
    const address1 = ref<string | null>(null)
    const zipCode = ref<string | null>(null)
    const city = ref<string | null>(null)
    const email = ref<string | null>(null)
    const phone = ref<string | null>(null)
    const darkMode = ref<boolean>(window.matchMedia('(prefers-color-scheme: dark)').matches)

    const isLoggedIn = computed(() => {
      return !!id.value
    })

    function giveConsent() {
      window._paq.push(['rememberConsentGiven'])
      hasGivenConsent.value = true
    }

    async function login(emailStr: string, password: string) {
      const res = await api.post<Record<string, string | null>>('auth/login', {
        username: emailStr,
        password: password
      })
      id.value = res.userId
      firstName.value = res.firstName
      lastName.value = res.lastName
      company.value = res.company
      address1.value = res.address1
      zipCode.value = res.zipCode
      city.value = res.city
      email.value = emailStr
      phone.value = res.phone
      if (route.query.returnUrl) {
        router.push({ path: route.query.returnUrl as string })
      } else {
        router.push({ name: 'Dashboard' })
      }
    }

    async function logout() {
      await api.post('auth/logout', {})
      id.value = null
      email.value = null
      window.location.reload()
    }

    async function forgotPassword(email: string) {
      await api.post('auth/forgotPassword', {
        username: email
      })
    }

    async function changePassword(
      public_user_id: string,
      token: string,
      password: string,
      confirmPassword: string
    ) {
      await api.post('auth/changePassword', {
        public_user_id,
        token,
        password,
        confirmPassword
      })
    }

    async function validateToken(public_user_id: string, token: string) {
      await api.post('auth/validateToken', {
        public_user_id,
        token
      })
    }

    async function fetchCaptcha() {
      return await api.getRaw('auth/captcha', {})
    }

    async function createUser(user: Record<string, string | boolean | number>) {
      await api.post('auth/user', user)
      if (route.query.returnUrl) {
        router.push(route.query.returnUrl.toString())
      } else {
        router.push({ name: 'Login' })
      }
    }

    async function getUser() {
      return await api.get<{ user: UserPublic; orders: any[] }>('user/self')
    }

    return {
      id,
      firstName,
      lastName,
      company,
      address1,
      zipCode,
      city,
      email,
      phone,
      hasGivenConsent,
      isLoggedIn,
      darkMode,
      giveConsent,
      login,
      logout,
      forgotPassword,
      changePassword,
      validateToken,
      fetchCaptcha,
      createUser,
      getUser
    }
  },
  {
    ...(typeof window !== 'undefined' && {
      persist: {
        storage: sessionStorage,
        paths: [
          'hasGivenConsent',
          'id',
          'email',
          'firstName',
          'lastName',
          'company',
          'address1',
          'zipCode',
          'city',
          'phone',
          'darkMode'
        ]
      }
    })
  }
)
