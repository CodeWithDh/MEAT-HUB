import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import twilio from "twilio";
import nodemailer from "nodemailer";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, "../../.env") });

// Function to generate OTP
export function createOtp() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

// SMS verification
const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const twilioPhoneNumber = process.env.TWILIO_PHONE_NUMBER;

const client = twilio(accountSid, authToken);

export async function sendCustomOtp(phoneNumber, otp) {
    try {
        console.log('Sending custom OTP to:', phoneNumber);

        // Send the custom OTP via SMS
        const message = await client.messages.create({
            body: `Your OTP is: ${otp}`,
            from: twilioPhoneNumber,
            to: phoneNumber,
        });

        console.log('Custom OTP sent! Message SID:', message.sid);
        return message.sid;
    } catch (error) {
        console.error('Error sending custom OTP:', error);
        throw error;
    }
}

export async function sendEmail(email, otp) {
    try {
        const auth = nodemailer.createTransport({
            service: "gmail",
            secure: true,
            port: 465,
            auth: {
                user: process.env.GMAIL_USER,
                pass: process.env.GMAIL_PASS,
            }
        });

        let receiver = {
            from: "noreply@gmail.com",
            to: email,
            subject: "OTP Verification for Password Reset",
            text: `Your OTP is: ${otp}`
        };

        await auth.sendMail(receiver);
        console.log("OTP Sent Successfully to", email);
    } catch (err) {
        console.error("Error sending email:", err);
    }
}
