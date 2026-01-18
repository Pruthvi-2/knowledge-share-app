export interface Session {
  id: string;
  presenterName: string;
  email: string;
  topic: string;
  description: string;
  presentationDate: Date;
  createdAt: Date;
}

export interface CreateSessionRequest {
  presenterName: string;
  email: string;
  topic: string;
  description: string;
  presentationDate: Date;
}
