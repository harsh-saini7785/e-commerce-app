import crypto from 'crypto';
import nodemailer from 'nodemailer';
import { logger } from '../logger/winston.logger';
import { env } from '../config/env';

export const generateRandomToken = (): string => {
  return crypto.randomBytes(20).toString('hex');
};

export const sendEmail = async (options: { to: string; subject: string; text: string }) => {
  try {
    const transporter = nodemailer.createTransport({
      host: env.EMAIL_HOST || 'smtp.gmail.com',
      port: Number(env.EMAIL_PORT) || 465,
      secure: true,
      auth: {
        user: env.EMAIL_USER,
        pass: env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: `"E-Commerce App" <${env.EMAIL_USER}>`,
      to: options.to,
      subject: options.subject,
      text: options.text,
    };

    const info = await transporter.sendMail(mailOptions);
    logger.info(`Email sent: ${info.messageId}`);
    return true;
  } catch (error) {
    logger.error('Error sending email: ', error);
    throw new Error('Email could not be sent');
  }
};
