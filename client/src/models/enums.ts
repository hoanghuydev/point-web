export enum UserRole {
    COLLABORATOR = 'COLLABORATOR',
    SETTLEMENT_COLLABORATOR = 'SETTLEMENT_COLLABORATOR',
    SETTLEMENT_AGENT = 'SETTLEMENT_AGENT',
    POINT_AGENT = 'POINT_AGENT',
    ADMIN = 'ADMIN'
  }
  
  export enum TaskType {
    NORMAL = 'NORMAL',
    SETTLEMENT = 'SETTLEMENT'
  }

export enum TaskStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  SUBMITTED = 'SUBMITTED',
  REJECTED = 'REJECTED',
  APPROVED = 'APPROVED'
}
  
  export enum TransactionType {
    EARNED = 'EARNED',
    REDEEMED = 'REDEEMED'
  }

export enum RewardType {
    VOUCHER = 'VOUCHER',
    PHYSICAL = 'PHYSICAL',
    DIGITAL = 'DIGITAL',
}

export enum TransactionStatus {
  SUCCESS = "SUCCESS",
  PENDING = "PENDING",
  FAILED = "FAILED",
}


