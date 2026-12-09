
import "./StudentHeader.css";

function StudentHeader({ breadcrumb }) {
  return (
    <header className="cb-topbar">
      <p className="cb-breadcrumb">{breadcrumb}</p>

      <div className="cb-top-actions">
        <div className="cb-top-user" title="Student profile">
          <div className="cb-avatar small">
            S
          </div>
        </div>
      </div>
    </header>
  );
}

export default StudentHeader;
