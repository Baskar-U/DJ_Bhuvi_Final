import { google } from 'googleapis';
import type { BookingRequest } from '@shared/schema';
import { readFileSync } from 'fs';
import { join } from 'path';

export class GoogleSheetsService {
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

  async addBookingRequest(bookingRequest: BookingRequest): Promise<void> {
    if (!this.isEnabled) {
      console.log('Google Sheets is disabled. Skipping booking request save.');
      return;
    }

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
        range: 'Booking Requests!A:F', // Using correct sheet name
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

  async createHeaderRow(): Promise<void> {
    if (!this.isEnabled) {
      console.log('Google Sheets is disabled. Skipping header row creation.');
      return;
    }

    try {
      const values = [
        ['ID', 'Name', 'Contact', 'Event Type', 'Details', 'Created At']
      ];

      await this.sheets.spreadsheets.values.update({
        spreadsheetId: this.spreadsheetId,
        range: 'Booking Requests!A1:F1',
        valueInputOption: 'RAW',
        requestBody: {
          values,
        },
      });

      console.log('Header row created in Google Sheets');
    } catch (error) {
      console.error('Error creating header row in Google Sheets:', error);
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
        await this.createHeaderRow();
      }
    } catch (error) {
      console.log('Initializing sheet with headers...');
      await this.createHeaderRow();
    }
  }
}

export const googleSheetsService = new GoogleSheetsService();