export interface PostCreateFile {
  /**
   * File path
   */
  filepath: string;
  /**
   * Public ID
   */
  public_id: string;
  /**
   * File type
   */
  file_type: string;
  /**
   * Account verification request ID
   */
  account_verification_request_id: string;
  [k: string]: any;
}

