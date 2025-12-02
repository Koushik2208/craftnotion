import Icon from '../UI/Icon';

const DocumentList = ({ documents = [] }) => {
  return (
    <div className="document-list">
      {documents.map((doc, index) => (
        <div key={index} className="document-item">
          <div className="document-icon">
            <Icon name="document" size="1.5rem" />
          </div>
          <div className="document-info">
            <div className="document-name">{doc.name}</div>
            <div className="document-meta">{doc.fileName} • {doc.size} • {doc.date}</div>
          </div>
          <div className="document-actions">
            <button className="document-action-btn" title="Accept">
              <span className="document-action-icon">
                <Icon name="check" size="0.75rem" />
              </span>
            </button>
            <button className="document-action-btn" title="Reject">
              <span className="document-action-icon">
                <Icon name="close" size="0.75rem" />
              </span>
            </button>
            <button className="btn btn-ghost btn-icon" title="More">
              <Icon name="more" size="1rem" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DocumentList;

