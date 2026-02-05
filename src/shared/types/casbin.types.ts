export type DeleteCasbinRuleRequest = CasbinRule

export interface CasbinRule {
  /**
   * Role name
   */
  subject: string
  /**
   * Resource/Path
   */
  object: string
  /**
   * HTTP Method
   */
  action: string
  // [k: string]: any;
}

export interface GetAllCasbinRulesResponse {
  /**
   * List of Casbin rules
   */
  items: CasbinRule[]
  // [k: string]: any;
}
export interface CasbinRule {
  /**
   * Role name
   */
  subject: string
  /**
   * Resource/Path
   */
  object: string
  /**
   * HTTP Method
   */
  action: string
  // [k: string]: any;
}

export interface PostCreateCasbinRequest {
  /**
   * Role name
   */
  subject: string
  /**
   * Resource/Path
   */
  object: string
  /**
   * HTTP Method
   */
  action: string
  // [k: string]: any;
}

export interface PostCreateCasbinResponse {
  /**
   * Role name
   */
  subject: string
  /**
   * Resource/Path
   */
  object: string
  /**
   * HTTP Method
   */
  action: string
  // [k: string]: any;
}

export interface PutUpdateCasbinRuleRequest {
  old_rule: CasbinRule
  new_rule: CasbinRule1
  // [k: string]: any;
}
/**
 * Old rule
 */
export interface CasbinRule {
  /**
   * Role name
   */
  subject: string
  /**
   * Resource/Path
   */
  object: string
  /**
   * HTTP Method
   */
  action: string
  // [k: string]: any;
}
/**
 * New rule
 */
export interface CasbinRule1 {
  /**
   * Role name
   */
  subject: string
  /**
   * Resource/Path
   */
  object: string
  /**
   * HTTP Method
   */
  action: string
  // [k: string]: any;
}
