const fs = require('fs');
const path = require('path');

const filePath = path.join(process.cwd(), 'backend', 'serviceAccountKey.json');
const content = fs.readFileSync(filePath, 'utf8');

try {
    // If it has literal newlines, we need to escape them before parsing.
    // This is a common issue when pasting into some editors.
    const escapedContent = content.replace(/\n/g, '\\n').replace(/\r/g, '');
    
    // But wait, the whole JSON object is on multiple lines. We only want to escape newlines inside the values.
    // This is hard with regex. 
    
    // Let's try to just fix the private_key specifically if it's the problem.
    // Actually, I'll just write the whole thing from scratch using the user's data.
    
    const data = {
        "type": process.env.FIREBASE_TYPE || "service_account",
        "project_id": process.env.FIREBASE_PROJECT_ID,
        "private_key_id": process.env.FIREBASE_PRIVATE_KEY_ID,
        "private_key": (process.env.FIREBASE_PRIVATE_KEY || "").replace(/\\n/g, '\n'),
        "client_email": process.env.FIREBASE_CLIENT_EMAIL,
        "client_id": process.env.FIREBASE_CLIENT_ID,
        "auth_uri": "https://accounts.google.com/o/oauth2/auth",
        "token_uri": "https://oauth2.googleapis.com/token",
        "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
        "client_x509_cert_url": process.env.FIREBASE_CLIENT_X509_CERT_URL,
        "universe_domain": "googleapis.com"
    };
    
    if (!data.project_id || !data.private_key) {
        console.log("Environment variables missing. Skipping file generation.");
    } else {
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
        console.log("JSON generated from environment variables and saved.");
    }
} catch (e) {
    console.log("JSON generation failed:", e.message);
}
