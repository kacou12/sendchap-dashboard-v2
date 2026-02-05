export interface GetAllRoleResponseWeb {
  /**
   * List of roles
   *
   * @minItems 1
   */
  items?: [GetRoleDetail, ...GetRoleDetail[]]
  [k: string]: any
}
export interface GetRoleDetail {
  /**
   * Role name
   */
  name: string
  /**
   * Role description
   */
  description: string
  /**
   * Created at
   */
  created_at: string
  /**
   * Role id
   */
  id: string
  [k: string]: any
}

export interface GetRoleResponseWeb {
  /**
   * Role id
   */
  id: string
  /**
   * Role name
   */
  name: string
  /**
   * Role description
   */
  description: string
  /**
   * Created at
   */
  created_at: string
  [k: string]: any
}

export interface PostAddPermissionRequestWeb {
  /**
   * List of permissions to add
   *
   * @minItems 1
   */
  permissions: [Permission, ...Permission[]]
  [k: string]: any
}
export interface Permission {
  /**
   * Permission value 1
   */
  v1: string
  /**
   * Permission value 2
   */
  v2: string
  [k: string]: any
}

export interface PostCreateRoleRequestWeb {
  /**
   * Role name
   */
  name: string
  /**
   * Role description
   */
  description: string
  /**
   * List of permissions for the role
   *
   * @minItems 1
   */
  permissions: [Permission, ...Permission[]]
  [k: string]: any
}
export interface Permission {
  /**
   * Permission value 1
   */
  v1: string
  /**
   * Permission value 2
   */
  v2: string
  // [k: string]: any;
}

export interface PostCreateRoleResponseWeb {
  /**
   * Role id
   */
  id: string
  /**
   * Role name
   */
  name: string
  /**
   * Role description
   */
  description: string
  /**
   * Created at
   */
  created_at: string
  [k: string]: any
}

export interface PostUpdatePermissionWeb {
  /**
   * Permission type
   */
  ptype: string
  /**
   * Permission value 1
   */
  v1: string
  /**
   * Permission value 2
   */
  v2: string
  [k: string]: any
}

export interface PutUpdateRoleRequestWeb {
  /**
   * Role ID
   */
  id: string
  /**
   * Role name
   */
  name: string
  /**
   * Role description
   */
  description: string
  [k: string]: any
}

export interface PutUpdateRoleResponseWeb {
  /**
   * Role id
   */
  id: string
  /**
   * Role name
   */
  name: string
  /**
   * Role description
   */
  description: string
  /**
   * Created at
   */
  created_at: string
  [k: string]: any
}
