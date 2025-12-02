const DocumentSummary = ({ docsOwed, docsPending, docsAccepted }) => {
  return (
    <div className="document-summary-grid">
      <div className="document-summary-card">
        <div className="document-summary-label">Docs Owed</div>
        <div className="document-summary-value">{docsOwed}</div>
      </div>
      <div className="document-summary-card">
        <div className="document-summary-label">Docs Pending Reviews</div>
        <div className="document-summary-value">{docsPending}</div>
      </div>
      <div className="document-summary-card">
        <div className="document-summary-label">Docs Accepted</div>
        <div className="document-summary-value">{docsAccepted}</div>
      </div>
    </div>
  );
};

export default DocumentSummary;

