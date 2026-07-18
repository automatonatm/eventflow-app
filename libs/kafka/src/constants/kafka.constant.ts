export const KAFKA_BROKER = process.env.KAFKA_BROKER ?? 'localhost:9092';
export const KAFKA_CLIENT_ID = process.env.KAFKA_CLIENT_ID ?? 'eventflowapp';
export const KAFKA_CONSUMER_GROUP =
  process.env.KAFKA_CONSUMER_GROUP ?? 'evenflowapp-consumer';

//TOPICS

export const KAFKA_TOPICS = {
  // Auth event
  USER_REGISTERED: 'user.registered',
  USER_LOGIN: 'user.login',
  PASSWORD_RESET_REQUESTED: 'password.reset-requested',

  // EVent events
  EVENT_CREATED: 'event.created',
  EVENT_UPDATED: 'event.updated',
  EVENT_CANCELED: 'event.canceled',

  // Ticket events
  TICKET_PURCHASED: 'ticket.purchased',
  TICKET_REFUNDED: 'ticket.refunded',
  TICKET_CANCELED: 'ticket.canceled',
  TICKET_CHECK_IN: 'ticket-check-in',

  // Payment Events
  PAYMENT_COMPLETED: 'payment.completed',
  PAYMENT_FAILED: 'payment.failed',
  PAYMENT_REFUNDED: 'payment.refunded',

  //Notification Triggers
  SEND_EMAIL: 'notification.send-email',
  SEND_PUSH: 'notification.send-push',
} as const;

export type KafkaTopics = (typeof KAFKA_TOPICS)[keyof typeof KAFKA_TOPICS];
