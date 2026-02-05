export interface CasbinRule {
  /**
   * Role name
   */
  subject: string;
  /**
   * Resource/Path
   */
  object: string;
  /**
   * HTTP Method
   */
  action: string;
  [k: string]: any;
}

