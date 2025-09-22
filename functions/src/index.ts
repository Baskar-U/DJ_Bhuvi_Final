/**
 * Import function triggers from their respective submodules:
 *
 * import {onCall} from "firebase-functions/v2/https";
 * import {onDocumentWritten} from "firebase-functions/v2/firestore";
 *
 * See a full list of supported triggers at https://firebase.google.com/docs/functions
 */

import { onRequest } from "firebase-functions/v2/https";
import { google } from 'googleapis';
import { readFileSync } from 'fs';
import { join } from 'path';
import { z } from 'zod';

// Booking request schema
const insertBookingRequestSchema = z.object({
  name: z.string().min(1),
  contact: z.string().min(1),
  eventType: z.string().optional(),
  details: z.string().optional(),
});

type BookingRequest = z.infer<typeof insertBookingRequestSchema> & {
  id: string;
  createdAt: Date;
};

// Google Sheets service
class GoogleSheetsService {
  private sheets;
  private auth;
  private spreadsheetId: string;

  constructor() {
    try {
      // Read Google Sheets configuration from JSON file
      const configPath = join(process.cwd(), 'config', 'google-sheets.json');
      const config = JSON.parse(readFileSync(configPath, 'utf8'));
      
      this.spreadsheetId = config.spreadsheet_id;
      
      // Initialize Google Sheets API with service account credentials
      this.auth = new google.auth.GoogleAuth({
        credentials: {
          type: config.type,
          project_id: config.project_id,
          private_key_id: config.private_key_id,
          private_key: config.private_key.replace(/\\n/g, '\n'),
          client_email: config.client_email,
          client_id: config.client_id,
          auth_uri: config.auth_uri,
          token_uri: config.token_uri,
          auth_provider_x509_cert_url: config.auth_provider_x509_cert_url,
          client_x509_cert_url: config.client_x509_cert_url,
        },
        scopes: ['https://www.googleapis.com/auth/spreadsheets'],
      });

      this.sheets = google.sheets({ version: 'v4', auth: this.auth });
      console.log('Google Sheets configuration loaded successfully');
    } catch (error) {
      console.error('Failed to load Google Sheets configuration:', error);
      throw error;
    }
  }

  async addBookingRequest(bookingRequest: BookingRequest): Promise<void> {
    try {
      // Prepare the row data
      const values = [
        [
          bookingRequest.id,
          bookingRequest.name,
          bookingRequest.contact,
          bookingRequest.eventType || '',
          bookingRequest.details || '',
          bookingRequest.createdAt?.toISOString() || new Date().toISOString(),
        ]
      ];

      // Append the data to the sheet
      await this.sheets.spreadsheets.values.append({
        spreadsheetId: this.spreadsheetId,
        range: 'Booking Requests!A:F',
        valueInputOption: 'RAW',
        requestBody: {
          values,
        },
      });

      console.log('Booking request added to Google Sheets successfully');
    } catch (error) {
      console.error('Error adding booking request to Google Sheets:', error);
      throw error;
    }
  }
}

// Initialize Google Sheets service
const googleSheetsService = new GoogleSheetsService();

// Booking API function
export const api = onRequest(async (req, res) => {
  // Enable CORS
  res.set('Access-Control-Allow-Origin', '*');
  res.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.set('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    res.status(204).send('');
    return;
  }

  // Handle booking requests
  if (req.path === '/api/booking' && req.method === 'POST') {
    try {
      console.log('Received booking request:', req.body);
      
      const bookingData = insertBookingRequestSchema.parse(req.body);
      console.log('Parsed booking data:', bookingData);
      
      // Create booking object with ID and timestamp
      const booking: BookingRequest = {
        ...bookingData,
        id: crypto.randomUUID(),
        createdAt: new Date(),
      };
      
      console.log('Created booking:', booking);
      
      // Save to Google Sheets
      await googleSheetsService.addBookingRequest(booking);
      console.log('Booking request saved to Google Sheets');
      
      res.json({ success: true, booking });
    } catch (error) {
      console.error('Booking request error:', error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Invalid booking data", 
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "Failed to create booking request" 
        });
      }
    }
    return;
  }

  // Handle other API routes
  res.status(404).json({ success: false, message: "API endpoint not found" });
});
