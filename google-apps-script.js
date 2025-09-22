// Google Apps Script to handle form submissions
// Deploy this as a web app and use the URL in your frontend

function doPost(e) {
  return doGet(e);
}

function doGet(e) {
  try {
    // Get data from URL parameters
    const dataParam = e.parameter.data;
    let data;
    
    if (dataParam) {
      // Parse the data from URL parameter
      data = JSON.parse(decodeURIComponent(dataParam));
    } else {
      // Return test response if no data
      return ContentService
        .createTextOutput(JSON.stringify({
          success: true,
          message: "Google Apps Script is running"
        }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    // Validate required fields
    if (!data.name || !data.contact) {
      return ContentService
        .createTextOutput(JSON.stringify({
          success: false,
          message: "Name and contact are required"
        }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    // Get the active spreadsheet
    const spreadsheetId = '1wkD43_798iKLQot5m6Vy8seDwsb09cBUvvuet6A7XI0';
    const sheet = SpreadsheetApp.openById(spreadsheetId).getSheetByName('Booking Requests');
    
    // Prepare the row data
    const rowData = [
      Utilities.getUuid(), // ID
      data.name,
      data.contact,
      data.eventType || '',
      data.details || '',
      new Date().toISOString()
    ];
    
    // Append the data to the sheet
    sheet.appendRow(rowData);
    
    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({
        success: true,
        message: "Booking request saved successfully",
        booking: {
          id: rowData[0],
          name: data.name,
          contact: data.contact,
          eventType: data.eventType,
          details: data.details,
          createdAt: rowData[5]
        }
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Return error response
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        message: "Failed to save booking request: " + error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
