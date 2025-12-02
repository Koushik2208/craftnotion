import Icon from '../UI/Icon';

const LoanInfo = ({ loanPurpose, loanAmount }) => {
  return (
    <div className="loan-info-card">
      <h3 className="loan-info-heading">LOAN REQUESTED</h3>
      <div className="loan-info-item">
        <div className="loan-info-icon">
          <Icon name="building" size="1.25rem" />
        </div>
        <div className="loan-info-content">
          <div className="loan-info-label">Loan Purpose</div>
          <div className="loan-info-value">{loanPurpose}</div>
        </div>
      </div>
      <div className="loan-info-item">
        <div className="loan-info-icon">
          <Icon name="dollar" size="1.25rem" />
        </div>
        <div className="loan-info-content">
          <div className="loan-info-label">Loan Amount</div>
          <div className="loan-info-value">{loanAmount}</div>
        </div>
      </div>
    </div>
  );
};

export default LoanInfo;

