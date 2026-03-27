export type LoginDto = {
  email: string;
  password: string;
};

export type SignUpDto = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone?: string;
};

export interface AuthResponse {
  token: string;
  user: {
    id: number;
    email: string;
    // ajoute ce que tu retournes réellement
  };
}
