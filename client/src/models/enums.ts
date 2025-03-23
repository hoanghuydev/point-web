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
    COMPLETED = 'COMPLETED',
    CANCELLED = 'CANCELLED',
    IN_PROGRESS = 'IN_PROGRESS'
  }
  
  export enum TransactionType {
    EARNED = 'EARNED',
    REDEEMED = 'REDEEMED'
  }