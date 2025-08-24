/**
 * RedSea STEM Hack Club - Google Apps Script Backend
 * Auto-creates spreadsheet and handles form submissions
 */

// Configuration
const CONFIG = {
  SPREADSHEET_NAME: 'RedSea STEM Hack Club Members',
  SHEET_NAME: 'Member Registrations',
  ADMIN_EMAIL: 'hmmmma78@gmail.com',
  FROM_EMAIL: 'RedSea STEM Hack Club <noreply@script.googleusercontent.com>'
};

/**
 * Main function to handle POST requests from the signup form
 */
function doPost(e) {
  try {
    console.log('Received POST request:', e.parameter);
    
    // Parse the form data
    const formData = parseFormData(e);
    console.log('Parsed form data:', formData);
    
    // Get or create the spreadsheet
    const sheet = getOrCreateSheet();
    console.log('Got sheet:', sheet.getName());
    
    // Add the data to the sheet
    const rowNumber = addDataToSheet(sheet, formData);
    console.log('Added data to row:', rowNumber);
    
    // Send confirmation emails
    sendConfirmationEmails(formData, rowNumber);
    console.log('Sent confirmation emails');
    
    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({
        success: true,
        message: 'Registration successful!',
        rowNumber: rowNumber
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    console.error('Error processing form submission:', error);
    
    // Return error response
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        message: 'Registration failed. Please try again.',
        error: error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Handle GET requests - return current member count for dashboard
 */
function doGet(e) {
  try {
    const sheet = getOrCreateSheet();
    const memberCount = getMemberCount(sheet);
    const recentMembers = getRecentMembers(sheet, 5);
    
    return ContentService
      .createTextOutput(JSON.stringify({
        success: true,
        memberCount: memberCount,
        recentMembers: recentMembers,
        lastUpdated: new Date().toISOString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    console.error('Error processing GET request:', error);
    
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        message: 'Failed to fetch data',
        error: error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Parse form data from the request
 */
function parseFormData(e) {
  const parameter = e.parameter;
  
  return {
    fullName: parameter.fullName || '',
    email: parameter.email || '',
    phone: parameter.phone || '',
    grade: parameter.grade || '',
    school: 'RedSea STEM High School', // Fixed school name
    membershipType: parameter.membershipType || 'Member',
    interests: parameter.interests || '',
    experience: parameter.experience || '',
    motivation: parameter.motivation || '', // Changed from goals to motivation
    availability: parameter.availability || '', // New field
    contribute: parameter.contribute || '', // New field
    howHeard: parameter.howHeard || '', // Changed from heardAbout
    daydreamTraining: parameter.daydreamTraining || 'no',
    commitment: parameter.commitment || '',
    newsletter: parameter.newsletter || '',
    timestamp: new Date(),
    ipAddress: getClientIP(e)
  };
}

/**
 * Get or create the spreadsheet and sheet
 */
function getOrCreateSheet() {
  // Try to find existing spreadsheet
  const files = DriveApp.getFilesByName(CONFIG.SPREADSHEET_NAME);
  let spreadsheet;
  
  if (files.hasNext()) {
    // Use existing spreadsheet
    const file = files.next();
    spreadsheet = SpreadsheetApp.open(file);
  } else {
    // Create new spreadsheet
    spreadsheet = SpreadsheetApp.create(CONFIG.SPREADSHEET_NAME);
    
    // Share with admin email if provided
    if (CONFIG.ADMIN_EMAIL && CONFIG.ADMIN_EMAIL !== 'your-admin-email@gmail.com') {
      try {
        spreadsheet.addEditor(CONFIG.ADMIN_EMAIL);
      } catch (error) {
        console.warn('Could not share with admin email:', CONFIG.ADMIN_EMAIL);
      }
    }
  }
  
  // Get or create the sheet
  let sheet = spreadsheet.getSheetByName(CONFIG.SHEET_NAME);
  
  if (!sheet) {
    sheet = spreadsheet.insertSheet(CONFIG.SHEET_NAME);
    setupSheetHeaders(sheet);
  } else if (sheet.getLastRow() === 0) {
    setupSheetHeaders(sheet);
  }
  
  return sheet;
}

/**
 * Setup headers for the sheet
 */
function setupSheetHeaders(sheet) {
  const headers = [
    'Timestamp',
    'Full Name',
    'Email',
    'Phone',
    'Grade',
    'School',
    'Membership Type',
    'Interests',
    'Experience Level',
    'Motivation',
    'Availability',
    'How to Contribute',
    'How Did You Hear About Us',
    'Daydream Training',
    'Commitment',
    'Newsletter',
    'IP Address',
    'Status'
  ];
  
  // Set headers
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  
  // Format headers
  const headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange.setBackground('#E62B1E');
  headerRange.setFontColor('#FFFFFF');
  headerRange.setFontWeight('bold');
  headerRange.setHorizontalAlignment('center');
  
  // Set column widths
  sheet.setColumnWidth(1, 150); // Timestamp
  sheet.setColumnWidth(2, 200); // Full Name
  sheet.setColumnWidth(3, 250); // Email
  sheet.setColumnWidth(4, 150); // Phone
  sheet.setColumnWidth(5, 100); // Grade
  sheet.setColumnWidth(6, 200); // School
  sheet.setColumnWidth(7, 150); // Membership Type
  sheet.setColumnWidth(8, 300); // Interests
  sheet.setColumnWidth(9, 150); // Experience
  sheet.setColumnWidth(10, 300); // Goals
  sheet.setColumnWidth(11, 200); // How heard
  sheet.setColumnWidth(12, 120); // IP
  sheet.setColumnWidth(13, 100); // Status
  
  // Freeze header row
  sheet.setFrozenRows(1);
}

/**
 * Add form data to the sheet
 */
function addDataToSheet(sheet, formData) {
  const rowData = [
    formData.timestamp,
    formData.fullName,
    formData.email,
    formData.phone,
    formData.grade,
    formData.school,
    formData.membershipType,
    formData.interests,
    formData.experience,
    formData.motivation,
    formData.availability,
    formData.contribute,
    formData.howHeard,
    formData.daydreamTraining,
    formData.commitment,
    formData.newsletter,
    formData.ipAddress,
    'Active'
  ];
  
  const nextRow = sheet.getLastRow() + 1;
  sheet.getRange(nextRow, 1, 1, rowData.length).setValues([rowData]);
  
  // Format the new row
  const newRowRange = sheet.getRange(nextRow, 1, 1, rowData.length);
  newRowRange.setBorder(true, true, true, true, false, false);
  
  // Alternate row colors
  if (nextRow % 2 === 0) {
    newRowRange.setBackground('#F8F9FA');
  }
  
  return nextRow;
}

/**
 * Send confirmation emails
 */
function sendConfirmationEmails(formData, rowNumber) {
  // Send email to new member
  sendMemberConfirmationEmail(formData);
  
  // Send notification to admin
  sendAdminNotificationEmail(formData, rowNumber);
}

/**
 * Send confirmation email to the new member
 */
function sendMemberConfirmationEmail(formData) {
  const subject = 'Welcome to RedSea STEM Hack Club! 🎉';
  
  const htmlBody = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f8f9fa;">
      <div style="background: linear-gradient(135deg, #E62B1E 0%, #1a1a1a 100%); padding: 30px; border-radius: 10px; text-align: center; margin-bottom: 20px;">
        <h1 style="color: white; margin: 0; font-size: 24px;">Welcome to RedSea STEM Hack Club!</h1>
        <p style="color: rgba(255,255,255,0.9); margin: 10px 0 0 0;">Your tech journey starts here 🚀</p>
      </div>
      
      <div style="background: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
        <h2 style="color: #E62B1E; margin-top: 0;">Hey ${formData.fullName}! 👋</h2>
        
        <p>We're absolutely <strong>thrilled</strong> to have you join our amazing tech community! Your registration as a <strong>${formData.membershipType}</strong> has been successfully processed.</p>
        
        <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #1a1a1a; margin-top: 0;">📝 Your Registration Details:</h3>
          <ul style="color: #555; line-height: 1.6;">
            <li><strong>Name:</strong> ${formData.fullName}</li>
            <li><strong>Email:</strong> ${formData.email}</li>
            <li><strong>Grade:</strong> ${formData.grade}</li>
            <li><strong>Membership Type:</strong> ${formData.membershipType}</li>
            <li><strong>Interests:</strong> ${formData.interests}</li>
          </ul>
        </div>
        
        <h3 style="color: #E62B1E;">🎯 What's Next?</h3>
        <ol style="color: #555; line-height: 1.8;">
          <li><strong>Attend our first meeting</strong> - Every Monday at RedSea STEM High School</li>
          <li><strong>Bring your laptop</strong> - You'll need it for all the cool projects we'll build</li>
          <li><strong>Check your email</strong> - We'll send you meeting details and updates</li>
          ${formData.daydreamTraining === 'yes' ? '<li><strong>🎮 Game Development Training</strong> - You\'ll receive specialized training for the Daydream Game Jam!</li>' : ''}
          <li><strong>Get ready to have fun</strong> - We promise learning has never been this exciting!</li>
        </ol>
        
        <div style="background: linear-gradient(135deg, #E62B1E 0%, #1a1a1a 100%); padding: 20px; border-radius: 8px; text-align: center; margin: 20px 0;">
          <p style="color: white; margin: 0; font-size: 16px;">
            <strong>🌟 Remember:</strong> Every expert was once a beginner!<br>
            You're about to embark on an incredible journey of learning, building, and growing.
          </p>
        </div>
        
        <p>If you have any questions before our first meeting, don't hesitate to reach out. We're here to help you succeed!</p>
        
        <p style="color: #E62B1E; font-weight: bold;">Welcome to the family! 🎉</p>
        
        <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
        
        <p style="color: #888; font-size: 14px; text-align: center;">
          <strong>RedSea STEM Hack Club</strong><br>
          Building the future of tech education in Red Sea 🌊<br>
          <a href="https://hackclub.com" style="color: #E62B1E;">Part of the global Hack Club network</a>
        </p>
      </div>
    </div>
  `;
  
  try {
    MailApp.sendEmail({
      to: formData.email,
      subject: subject,
      htmlBody: htmlBody
    });
  } catch (error) {
    console.error('Error sending member confirmation email:', error);
  }
}

/**
 * Send notification email to admin
 */
function sendAdminNotificationEmail(formData, rowNumber) {
  if (!CONFIG.ADMIN_EMAIL || CONFIG.ADMIN_EMAIL === 'your-admin-email@gmail.com') {
    return; // Skip if no admin email configured
  }
  
  const subject = `New Member Registration - ${formData.fullName} (${formData.membershipType})`;
  
  const htmlBody = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <h2 style="color: #E62B1E;">New Member Registration 📝</h2>
      
      <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h3>Member Details:</h3>
        <ul>
          <li><strong>Name:</strong> ${formData.fullName}</li>
          <li><strong>Email:</strong> ${formData.email}</li>
          <li><strong>Phone:</strong> ${formData.phone}</li>
          <li><strong>Grade:</strong> ${formData.grade}</li>
          <li><strong>School:</strong> ${formData.school}</li>
          <li><strong>Membership Type:</strong> ${formData.membershipType}</li>
          <li><strong>Experience Level:</strong> ${formData.experience}</li>
          <li><strong>Interests:</strong> ${formData.interests}</li>
          <li><strong>Motivation:</strong> ${formData.motivation}</li>
          <li><strong>Availability:</strong> ${formData.availability}</li>
          <li><strong>How to Contribute:</strong> ${formData.contribute}</li>
          <li><strong>How they heard about us:</strong> ${formData.howHeard}</li>
          <li><strong>Daydream Training:</strong> ${formData.daydreamTraining === 'yes' ? '🎮 YES - Wants game development training!' : 'No'}</li>
          <li><strong>Registration Time:</strong> ${formData.timestamp}</li>
          <li><strong>Sheet Row:</strong> ${rowNumber}</li>
        </ul>
      </div>
      
      <p><strong>Action Required:</strong></p>
      <ul>
        <li>Send meeting details and club information</li>
        <li>Add them to member tracking system</li>
        ${formData.daydreamTraining === 'yes' ? '<li><strong>🎮 PRIORITY:</strong> Enroll in game development training program for Daydream!</li>' : ''}
        <li>Welcome them to the community</li>
      </ul>
    </div>
  `;
  
  try {
    MailApp.sendEmail({
      to: CONFIG.ADMIN_EMAIL,
      subject: subject,
      htmlBody: htmlBody
    });
  } catch (error) {
    console.error('Error sending admin notification email:', error);
  }
}

/**
 * Get member count for dashboard
 */
function getMemberCount(sheet) {
  const lastRow = sheet.getLastRow();
  return Math.max(0, lastRow - 1); // Subtract 1 for header row
}

/**
 * Get recent members for dashboard
 */
function getRecentMembers(sheet, count = 5) {
  const lastRow = sheet.getLastRow();
  if (lastRow <= 1) return [];
  
  const startRow = Math.max(2, lastRow - count + 1);
  const numRows = lastRow - startRow + 1;
  
  if (numRows <= 0) return [];
  
  const data = sheet.getRange(startRow, 1, numRows, 7).getValues(); // Get first 7 columns
  
  return data.reverse().map(row => ({
    timestamp: row[0],
    name: row[1],
    email: row[2],
    membershipType: row[6]
  }));
}

/**
 * Get client IP address (basic implementation)
 */
function getClientIP(e) {
  // This is a basic implementation
  // Google Apps Script doesn't provide direct access to client IP
  return 'N/A';
}

/**
 * Test function to verify setup
 */
function testSetup() {
  console.log('Testing RedSea STEM Hack Club setup...');
  
  try {
    // Test sheet creation
    const sheet = getOrCreateSheet();
    console.log('✅ Sheet created/accessed successfully');
    
    // Test data addition
    const testData = {
      fullName: 'Test User',
      email: 'test@example.com',
      phone: '+201234567890',
      grade: '10',
      school: 'RedSea STEM High School',
      membershipType: 'Club Member',
      interests: 'Web Development, Robotics',
      experience: 'Beginner',
      goals: 'Learn programming and build cool projects',
      heardAbout: 'Friend recommendation',
      timestamp: new Date(),
      ipAddress: 'N/A'
    };
    
    const rowNumber = addDataToSheet(sheet, testData);
    console.log('✅ Test data added at row:', rowNumber);
    
    // Test member count
    const memberCount = getMemberCount(sheet);
    console.log('✅ Member count:', memberCount);
    
    console.log('🎉 All tests passed! Setup is working correctly.');
    
  } catch (error) {
    console.error('❌ Test failed:', error);
  }
}
