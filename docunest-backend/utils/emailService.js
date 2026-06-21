const dotenv = require("dotenv");
const fs = require("fs");
const path = require("path");
const nodemailer = require("nodemailer");
const Handlebars = require("handlebars");

dotenv.config({ path: path.resolve(__dirname, "..", ".env") });

const requiredEmailVars = [
  "EMAIL_HOST",
  "EMAIL_PORT",
  "EMAIL_USER",
  "EMAIL_PASS",
  "EMAIL_FROM",
];

const getEmailTransport = () => {
  const missingEmailVars = requiredEmailVars.filter((key) => !process.env[key]);
  if (missingEmailVars.length) {
    throw new Error(
      `Missing email configuration in .env: ${missingEmailVars.join(", ")}`
    );
  }
  

  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT),
    secure: process.env.EMAIL_SECURE === "true",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

const loadTemplate = (templateName, context) => {
  const templatePath = path.resolve(__dirname, "..", "templates", `${templateName}.handlebars`);
  const source = fs.readFileSync(templatePath, "utf8");
  const compiled = Handlebars.compile(source);
  return compiled(context);
};

const sendEmail = async ({ to, subject, template, context }) => {
  const html = loadTemplate(template, context);

  const transporter = getEmailTransport();
  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to,
    subject,
    html,
  };

  await transporter.sendMail(mailOptions);
};

module.exports = sendEmail;
