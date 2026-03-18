// Types
export interface Permission {
  id: string
  name: string
  description: string
  moduleId: number
  //   object:url API , EX : /admin/api/v1/user
  v1_object: string
  //   action : GET POST PUT PATCH DELETE
  v2_action: string
  is_default?: boolean
  route_name?: string
}

export interface Module {
  id: number
  name: string
}
