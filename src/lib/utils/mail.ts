import "server-only";
import nodemailer from "nodemailer";

const user = process.env.MAIL_USER?.trim();
const pass = process.env.MAIL_PASSWORD?.replace(/\s/g, "");

if (!user || !pass) {
  throw new Error("Mail credentials are missing");
}

export const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user,
    pass,
  },
  connectionTimeout: 10000,
  greetingTimeout: 10000,
  socketTimeout: 15000,
  dnsTimeout: 10000,
});

console.log("EMAIL_USER:", user);
console.log("PASS length:", pass.length);

// import nodemailer from "nodemailer";

// export const transporter = nodemailer.createTransport({
//   service: "gmail",
//   auth: {
//     user: process.env.MAIL_USER,
//     pass: process.env.MAIL_PASSWORD,
//   },
// });

