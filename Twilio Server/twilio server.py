from flask import Flask, request, jsonify
from flask_cors import CORS
from twilio.rest import Client
from dotenv import load_dotenv
import os

# Load environment variables
load_dotenv()

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Twilio credentials from environment variables
TWILIO_ACCOUNT_SID = os.getenv('TWILIO_ACCOUNT_SID')
TWILIO_AUTH_TOKEN = os.getenv('TWILIO_AUTH_TOKEN')
TWILIO_PHONE_NUMBER = os.getenv('TWILIO_PHONE_NUMBER')

# Initialize Twilio client
client = Client(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN)

@app.route('/send-sms', methods=['POST'])
def send_sms():
    try:
        # Get data from request
        data = request.get_json()
        
        if not data:
            return jsonify({'error': 'No data provided'}), 400
        
        to_number = data.get('to')
        message_body = data.get('message')
        
        # Validate required fields
        if not to_number or not message_body:
            return jsonify({'error': 'Missing required fields: to or message'}), 400
        
        # Send SMS using Twilio
        message = client.messages.create(
            body=message_body,
            from_=TWILIO_PHONE_NUMBER,
            to=to_number
        )
        
        # Return success response
        return jsonify({
            'success': True,
            'message_sid': message.sid,
            'status': message.status,
            'to': to_number
        }), 200
        
    except Exception as e:
        print(f"❌ Error sending SMS: {str(e)}")
        return jsonify({'error': f'Failed to send SMS: {str(e)}'}), 500

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'healthy', 'service': 'sms-api'}), 200

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)