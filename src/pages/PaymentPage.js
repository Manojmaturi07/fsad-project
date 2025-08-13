import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/PaymentPage.css';
import Navbar from '../components/Navbar';

const PaymentPage = () => {
  const navigate = useNavigate();
  const [selectedMethod, setSelectedMethod] = useState('card');
  const [formData, setFormData] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    upiId: '',
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setShowSuccess(true);
      
      // Redirect to home after 3 seconds
      setTimeout(() => {
        navigate('/');
      }, 3000);
    }, 2000);
  };

  if (showSuccess) {
    return (
      <div className="payment-page">
        <Navbar />
        <div className="success-container">
          <div className="success-icon">✓</div>
          <h2>Payment Successful!</h2>
          <p>Your appointment has been confirmed.</p>
          <p>Redirecting to home page...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-page">
      <Navbar />
      <div className="payment-container">
        <h2>Payment Details</h2>
        
        <div className="payment-methods">
          <button 
            className={`method-btn ${selectedMethod === 'card' ? 'active' : ''}`}
            onClick={() => setSelectedMethod('card')}
          >
            <span className="method-icon">💳</span>
            Card Payment
          </button>
          <button 
            className={`method-btn ${selectedMethod === 'upi' ? 'active' : ''}`}
            onClick={() => setSelectedMethod('upi')}
          >
            <span className="method-icon">📱</span>
            UPI
          </button>
          <button 
            className={`method-btn ${selectedMethod === 'qr' ? 'active' : ''}`}
            onClick={() => setSelectedMethod('qr')}
          >
            <span className="method-icon">📷</span>
            QR Code
          </button>
        </div>

        <form onSubmit={handleSubmit} className="payment-form">
          {selectedMethod === 'card' && (
            <>
              <div className="form-group">
                <label htmlFor="cardNumber">Card Number</label>
                <input
                  type="text"
                  id="cardNumber"
                  name="cardNumber"
                  placeholder="1234 5678 9012 3456"
                  value={formData.cardNumber}
                  onChange={handleInputChange}
                  required
                  maxLength="19"
                />
              </div>

              <div className="form-group">
                <label htmlFor="cardName">Cardholder Name</label>
                <input
                  type="text"
                  id="cardName"
                  name="cardName"
                  placeholder="John Doe"
                  value={formData.cardName}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="expiryDate">Expiry Date</label>
                  <input
                    type="text"
                    id="expiryDate"
                    name="expiryDate"
                    placeholder="MM/YY"
                    value={formData.expiryDate}
                    onChange={handleInputChange}
                    required
                    maxLength="5"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="cvv">CVV</label>
                  <input
                    type="text"
                    id="cvv"
                    name="cvv"
                    placeholder="123"
                    value={formData.cvv}
                    onChange={handleInputChange}
                    required
                    maxLength="3"
                  />
                </div>
              </div>
            </>
          )}

          {selectedMethod === 'upi' && (
            <div className="form-group">
              <label htmlFor="upiId">UPI ID</label>
              <input
                type="text"
                id="upiId"
                name="upiId"
                placeholder="example@upi"
                value={formData.upiId}
                onChange={handleInputChange}
                required
              />
              <p className="upi-note">Enter your UPI ID to receive payment request</p>
            </div>
          )}

          {selectedMethod === 'qr' && (
            <div className="qr-section">
              <div className="qr-code">
                <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=payment-details" alt="Payment QR Code" />
              </div>
              <p className="qr-note">Scan this QR code with your mobile payment app</p>
            </div>
          )}

          <div className="payment-summary">
            <h3>Payment Summary</h3>
            <div className="summary-row">
              <span>Service Fee</span>
              <span>$100.00</span>
            </div>
            <div className="summary-row">
              <span>Tax</span>
              <span>$10.00</span>
            </div>
            <div className="summary-row total">
              <span>Total Amount</span>
              <span>$110.00</span>
            </div>
          </div>

          <button 
            type="submit" 
            className="pay-button"
            disabled={isProcessing}
          >
            {isProcessing ? 'Processing...' : 'Pay Now'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PaymentPage;