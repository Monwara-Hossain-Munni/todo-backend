import { Injectable } from "@nestjs/common";

@Injectable()
export class MailerService {
  sendMail(to: string, subject: string, text: string) {
    console.log(`📧 To: ${to}\nSubject: ${subject}\nBody: ${text}`);
  }
}
