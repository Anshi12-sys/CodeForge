'use strict';

const nodemailer = require('nodemailer');
const env = require('../config/env');
const logger = require('./logger');

/**
 * @module utils/mailer
 * @description Nodemailer email service with verification and password reset templates
 */

let transporter = null;

/**
 * Create and cache the nodemailer transporter
 * @returns {import('nodemailer').Transporter}
 */
const getTransporter = () => {
  if (transporter) return transporter;

  if (!env.SMTP_USER || !env.SMTP_PASS) {
    // Use ethereal (test account) if no SMTP credentials
    logger.warn('⚠️  No SMTP credentials. Emails will be logged but not sent.');
    transporter = {
      sendMail: async (options) => {
        logger.info(`📧 [MOCK EMAIL] To: ${options.to}, Subject: ${options.subject}`);
        return { messageId: `mock-${Date.now()}@codeforge.dev` };
      },
    };
    return transporter;
  }

  transporter = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_PORT === 465,
    auth: {
      user: env.SMTP_USER,
      pass: env.SMTP_PASS,
    },
    tls: {
      rejectUnauthorized: env.NODE_ENV === 'production',
    },
  });

  return transporter;
};

/**
 * Base email sender
 * @param {Object} options - Mail options
 * @returns {Promise<Object>}
 */
const sendEmail = async (options) => {
  try {
    const mailer = getTransporter();
    const result = await mailer.sendMail({
      from: `"${env.APP_NAME}" <${env.EMAIL_FROM}>`,
      ...options,
    });
    logger.info(`📧 Email sent successfully to ${options.to} | MessageId: ${result.messageId}`);
    return result;
  } catch (err) {
    logger.error(`❌ Failed to send email to ${options.to}: ${err.message}`);
    throw err;
  }
};

/**
 * Send email verification email
 * @param {string} email - Recipient email
 * @param {string} username - User's display name
 * @param {string} token - Email verification token
 * @returns {Promise<Object>}
 */
const sendVerificationEmail = async (email, username, token) => {
  const verifyUrl = `${env.CLIENT_URL}/verify-email?token=${token}`;

  return sendEmail({
    to: email,
    subject: `Verify your ${env.APP_NAME} account`,
    html: `
      <!DOCTYPE html>
      <html>
      <head><meta charset="utf-8"><title>Email Verification</title></head>
      <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f5f5f5;">
        <div style="background: white; border-radius: 12px; padding: 40px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #6366f1; font-size: 28px; margin: 0;">⚡ ${env.APP_NAME}</h1>
          </div>
          <h2 style="color: #1a1a2e; margin-bottom: 16px;">Verify your email address</h2>
          <p style="color: #555; line-height: 1.6;">Hi ${username},</p>
          <p style="color: #555; line-height: 1.6;">
            Thanks for signing up for ${env.APP_NAME}! Please verify your email address to get started.
          </p>
          <div style="text-align: center; margin: 32px 0;">
            <a href="${verifyUrl}" 
               style="background: #6366f1; color: white; padding: 14px 32px; text-decoration: none; 
                      border-radius: 8px; font-size: 16px; font-weight: bold; display: inline-block;">
              Verify Email Address
            </a>
          </div>
          <p style="color: #888; font-size: 14px;">This link expires in 24 hours.</p>
          <p style="color: #888; font-size: 14px;">
            If you didn't create an account, you can safely ignore this email.
          </p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 24px 0;">
          <p style="color: #aaa; font-size: 12px; text-align: center;">
            © ${new Date().getFullYear()} ${env.APP_NAME}. All rights reserved.
          </p>
        </div>
      </body>
      </html>
    `,
    text: `Hi ${username},\n\nVerify your email: ${verifyUrl}\n\nThis link expires in 24 hours.`,
  });
};

/**
 * Send password reset email
 * @param {string} email - Recipient email
 * @param {string} username - User's display name
 * @param {string} token - Password reset token
 * @returns {Promise<Object>}
 */
const sendPasswordResetEmail = async (email, username, token) => {
  const resetUrl = `${env.CLIENT_URL}/reset-password?token=${token}`;

  return sendEmail({
    to: email,
    subject: `Reset your ${env.APP_NAME} password`,
    html: `
      <!DOCTYPE html>
      <html>
      <head><meta charset="utf-8"><title>Password Reset</title></head>
      <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f5f5f5;">
        <div style="background: white; border-radius: 12px; padding: 40px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #6366f1; font-size: 28px; margin: 0;">⚡ ${env.APP_NAME}</h1>
          </div>
          <h2 style="color: #1a1a2e; margin-bottom: 16px;">Reset your password</h2>
          <p style="color: #555; line-height: 1.6;">Hi ${username},</p>
          <p style="color: #555; line-height: 1.6;">
            We received a request to reset your ${env.APP_NAME} password. Click below to set a new password:
          </p>
          <div style="text-align: center; margin: 32px 0;">
            <a href="${resetUrl}" 
               style="background: #ef4444; color: white; padding: 14px 32px; text-decoration: none; 
                      border-radius: 8px; font-size: 16px; font-weight: bold; display: inline-block;">
              Reset Password
            </a>
          </div>
          <p style="color: #888; font-size: 14px;">This link expires in 1 hour. If you didn't request this, please ignore this email.</p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 24px 0;">
          <p style="color: #aaa; font-size: 12px; text-align: center;">
            © ${new Date().getFullYear()} ${env.APP_NAME}. All rights reserved.
          </p>
        </div>
      </body>
      </html>
    `,
    text: `Hi ${username},\n\nReset your password: ${resetUrl}\n\nThis link expires in 1 hour.`,
  });
};

/**
 * Send welcome email after verification
 * @param {string} email - Recipient email
 * @param {string} username - User's display name
 * @returns {Promise<Object>}
 */
const sendWelcomeEmail = async (email, username) => {
  return sendEmail({
    to: email,
    subject: `Welcome to ${env.APP_NAME}! 🚀`,
    html: `
      <!DOCTYPE html>
      <html>
      <head><meta charset="utf-8"><title>Welcome</title></head>
      <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f5f5f5;">
        <div style="background: white; border-radius: 12px; padding: 40px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #6366f1; font-size: 28px; margin: 0;">⚡ ${env.APP_NAME}</h1>
          </div>
          <h2 style="color: #1a1a2e;">Welcome aboard, ${username}! 🎉</h2>
          <p style="color: #555; line-height: 1.6;">
            You're all set! Start solving problems, participate in contests, and level up your coding skills.
          </p>
          <div style="text-align: center; margin: 32px 0;">
            <a href="${env.CLIENT_URL}/problems" 
               style="background: #6366f1; color: white; padding: 14px 32px; text-decoration: none; 
                      border-radius: 8px; font-size: 16px; font-weight: bold; display: inline-block;">
              Start Coding
            </a>
          </div>
        </div>
      </body>
      </html>
    `,
    text: `Welcome to ${env.APP_NAME}, ${username}! Start solving: ${env.CLIENT_URL}/problems`,
  });
};

module.exports = { sendEmail, sendVerificationEmail, sendPasswordResetEmail, sendWelcomeEmail };
