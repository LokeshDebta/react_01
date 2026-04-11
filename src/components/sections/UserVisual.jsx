import { ArrowRight, ShieldCheck } from 'lucide-react';
import { login } from '../../config/authConfig';
import '../../style/sections/UserVisual.css';

const UserVisual = () => {
  return (
    <section className="user-wrapper pnb-theme">
      <div className="user-content">
        
        <div className="user-badge">
          Important: पंजाब नेशनल बैंक never asks for OTP, PIN or Password
        </div>

        <h1 className="user-title">
          Welcome to <span className="highlight">PNB Digital Banking</span>
        </h1>

        <p className="user-description">
          Delivering secure, reliable and customer-centric banking services with a legacy of trust. Access your accounts, manage transactions and explore financial services with confidence.
        </p>

        {/* Merchant Services Block */}
        <div className="merchant-box">
          <h3>Merchant Services</h3>
          <p>
            Accept payments seamlessly with our POS, QR and online payment solutions tailored for your business growth.
          </p>
        </div>

        <div className="user-cta">
          <button onClick={login} className="btn-primary">
            Retail Login <ArrowRight size={16} />
          </button>
          <button onClick={login} className="btn-secondary">
            Corporate Login
          </button>
        </div>

        <div className="user-stats">
          <div className="stat-item">
            <h4>105+</h4>
            <p>Years of Service</p>
          </div>
          <div className="stat-item">
            <h4>150M+</h4>
            <p>Customers</p>
          </div>
          <div className="stat-item">
            <p>
              Secure Banking{' '}
              <ShieldCheck size={14} strokeWidth={3} color="#f4b400" />
            </p>
          </div>
        </div>
      </div>

      <div className="user-visual-image-only">
        <img
          src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgxqZld5dmKdjvkl8aFASvRIaWV5MPhOMSbRUqn_e6ME8VmTZfwB5Zcv9HoLWLEcShHNxb5IQ_DOnWum5QyBTPcIQoft_tJzg1kRHzhEJYGDf_sd-eGGZEiqydnvu4Lib55kEEzbN3UqMvZJ3_gSNrrtXaOxM6au-z3102Z8I5QrOVCExS4oUQThNWy8iY/s526/Punjab%20National%20Bank%20(PNB)%20Local%20Bank%20Officer%20(LBO)%20Recruitment%202025%20-%20Apply%20Online%20for%20750%20Posts..%20Careers247.in.jpg"
          alt="PNB Banking"
          className="credit-card-only-img"
        />
      </div>
    </section>
  );
};

export default UserVisual;