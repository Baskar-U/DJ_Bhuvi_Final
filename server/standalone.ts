import express from 'express';
import cors from 'cors';
import { google } from 'googleapis';
import { readFileSync } from 'fs';
import { join } from 'path';
import { z } from 'zod';

const app = express();
const PORT = process.env.PORT || 3001;

// CORS configuration
app.use(cors({
  origin: ['https://dj-events-20630.web.app', 'http://localhost:5173', 'http://localhost:3000'],
  credentials: true
}));

app.use(express.json());

// Booking request schema
const bookingRequestSchema = z.object({
  name: z.string().min(1, "Name is required"),
  contact: z.string().min(1, "Contact is required"),
  eventType: z.string().optional(),
  details: z.string().optional(),
});

// Google Sheets service
class GoogleSheetsService {
  private sheets;
  private auth;
  private spreadsheetId: string;
  private isEnabled: boolean;

  constructor() {
    try {
      // Read Google Sheets configuration from JSON file
      const configPath = join(process.cwd(), 'config', 'google-sheets.json');
      const config = JSON.parse(readFileSync(configPath, 'utf8'));
      
      this.isEnabled = true;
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
      console.log('Failed to load Google Sheets configuration:', error);
      console.log('Google Sheets integration will be disabled.');
      this.isEnabled = false;
    }
  }

  async addBookingRequest(bookingData: any): Promise<void> {
    if (!this.isEnabled) {
      console.log('Google Sheets is disabled. Skipping booking request save.');
      return;
    }

    try {
      // Create a unique ID for the booking
      const bookingId = Date.now().toString() + Math.random().toString(36).substr(2, 9);
      
      // Prepare the row data
      const values = [
        [
          bookingId,
          bookingData.name,
          bookingData.contact,
          bookingData.eventType || '',
          bookingData.details || '',
          new Date().toISOString(),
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

  async initializeSheet(): Promise<void> {
    if (!this.isEnabled) {
      console.log('Google Sheets is disabled. Skipping sheet initialization.');
      return;
    }

    try {
      // Check if the sheet exists and has headers
      const response = await this.sheets.spreadsheets.values.get({
        spreadsheetId: this.spreadsheetId,
        range: 'Booking Requests!A1:F1',
      });

      if (!response.data.values || response.data.values.length === 0) {
        // Create header row
        const headerValues = [['ID', 'Name', 'Contact', 'Event Type', 'Details', 'Created At']];
        await this.sheets.spreadsheets.values.update({
          spreadsheetId: this.spreadsheetId,
          range: 'Booking Requests!A1:F1',
          valueInputOption: 'RAW',
          requestBody: {
            values: headerValues,
          },
        });
        console.log('Header row created in Google Sheets');
      }
    } catch (error) {
      console.log('Initializing sheet with headers...');
      const headerValues = [['ID', 'Name', 'Contact', 'Event Type', 'Details', 'Created At']];
      await this.sheets.spreadsheets.values.update({
        spreadsheetId: this.spreadsheetId,
        range: 'Booking Requests!A1:F1',
        valueInputOption: 'RAW',
        requestBody: {
          values: headerValues,
        },
      });
    }
  }
}

const googleSheetsService = new GoogleSheetsService();

// Initialize the sheet when the server starts
googleSheetsService.initializeSheet().catch(console.error);

// Health check endpoint
app.get('/health', (req, res) => {
      res.json({ status: 'OK', message: 'DJ Bhuvi Backend is running' });
});

// Booking endpoint
app.post('/api/booking', async (req, res) => {
  console.log('Received booking request:', req.body);
  
  try {
    const bookingData = bookingRequestSchema.parse(req.body);
    console.log('Parsed booking data:', bookingData);
    
    // Save to Google Sheets
    await googleSheetsService.addBookingRequest(bookingData);
    
    res.json({ 
      success: true, 
      message: 'Booking request saved successfully',
      booking: {
        ...bookingData,
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        createdAt: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('Booking request error:', error);
    if (error instanceof z.ZodError) {
      res.status(400).json({ 
        success: false, 
        message: 'Invalid booking data', 
        errors: error.errors 
      });
    } else {
      res.status(500).json({ 
        success: false, 
        message: 'Failed to save booking request' 
      });
    }
  }
});

app.listen(PORT, () => {
  console.log(`DJ Bhuvi Backend server running on port ${PORT}`);
});

