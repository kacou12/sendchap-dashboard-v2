import { AppRoute } from '@/core/constants/app-route'
import router from '@/core/router/router.index'
import type { LoginForm, LoginRequest } from '@/features/auth/services/auth-type'
import type { AxiosError } from 'axios'
import { useToast } from 'vue-toastification'
import { fetchAdminPoliciesByRoleIdApi, loginApi, logoutApi, refreshTokenApi } from './auth-api'
import { destroySensitiveInfo, saveToken } from './auth-util'

export async function loginWithCredential({ email, password }: LoginForm) {
  const toast = useToast()
  try {
    const data: LoginRequest = {
      email: email.trim(),
      password: password.trim(),
    }

    const res = await loginApi(data)
    const { access_token } = res.data.data! ?? {}
    saveToken(access_token)

    return res.data
  } catch (error: any) {
    const localError = error as AxiosError
    // toast.error((error as AxiosError).message)
    //@ts-ignore
    toast.error(localError.response?.data.msg ?? "Quelque chose s'est mal passé")
    // throw Error(error.response.data.message)
  }
}

export async function refreshToken(): Promise<string | undefined> {
  try {
    // if (getRefreshToken() && getDeviceId()) {
    // const data: RefreshTokenRequest = {
    //   grantType: 'refresh_token',
    //   clientId: import.meta.env.CLIENT_ID ?? '',
    //   clientSecret: import.meta.env.CLIENT_SECRET ?? '',
    //   refreshToken: getRefreshToken() ?? '',
    // }

    const res = await refreshTokenApi()
    const accessToken = res.data
    saveToken(accessToken)
    // TODO: display dialog session expired
    return 'Successfully'
    // }

    // destroySensitiveInfo()
    // router.push({ name: AppRoute.LOGIN.name })
  } catch {
    // TODO: display dialog session expired
    destroySensitiveInfo()
    router.push({ name: AppRoute.LOGIN.name })
  }
}

export async function fetchAdminPoliciesByRoleId(roleId: string) {
  try {
    const res = await fetchAdminPoliciesByRoleIdApi(roleId)
    return res.data
  } catch (error: any) {
    throw Error(error.response.data.message)
  }
}

export async function logout() {
  try {
    await logoutApi()
    destroySensitiveInfo()
  } catch {
    destroySensitiveInfo()
  }
  // router.push({ name: AppRoute.LOGIN.name })
}
