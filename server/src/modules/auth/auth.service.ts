export class AuthService {
  login(email: string) {
    return {
      userId: 1,
      name: "Ajay Jangam",
      email,
    };
  }
}
